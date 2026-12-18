import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import ts from "typescript";

const ROOT_DIR = process.cwd();
const SRC_DIR = path.join(ROOT_DIR, "src");
const EXTENSIONS = new Set([".ts", ".tsx"]);

function walk(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath, results);
    } else if (entry.isFile() && EXTENSIONS.has(path.extname(entry.name))) {
      results.push(fullPath);
    }
  }
  return results;
}

function getNextLinkIdentifiers(sourceFile) {
  const names = new Set();

  for (const stmt of sourceFile.statements) {
    if (
      !ts.isImportDeclaration(stmt) ||
      !ts.isStringLiteral(stmt.moduleSpecifier) ||
      stmt.moduleSpecifier.text !== "next/link" ||
      !stmt.importClause
    ) {
      continue;
    }

    if (stmt.importClause.name) {
      names.add(stmt.importClause.name.text);
    }

    const bindings = stmt.importClause.namedBindings;
    if (bindings && ts.isNamedImports(bindings)) {
      for (const el of bindings.elements) {
        const importedName = el.propertyName ? el.propertyName.text : el.name.text;
        if (importedName === "default") {
          names.add(el.name.text);
        }
      }
    }
  }

  return names;
}

function hasPrefetchFalse(attributes, sourceFile) {
  let effectivePrefetch = null;

  for (const prop of attributes.properties) {
    if (ts.isJsxAttribute(prop) && prop.name.getText(sourceFile) === "prefetch") {
      if (
        prop.initializer &&
        ts.isJsxExpression(prop.initializer) &&
        prop.initializer.expression &&
        prop.initializer.expression.kind === ts.SyntaxKind.FalseKeyword
      ) {
        effectivePrefetch = false;
      } else {
        effectivePrefetch = "non-false";
      }
    }
  }

  return effectivePrefetch === false;
}

function main() {
  if (!fs.existsSync(SRC_DIR)) {
    console.error(`Source directory not found: ${SRC_DIR}`);
    process.exit(1);
  }

  const files = walk(SRC_DIR).sort();
  let totalLinks = 0;
  const violations = [];

  for (const filePath of files) {
    const content = fs.readFileSync(filePath, "utf8");
    if (!content.includes("next/link")) {
      continue;
    }

    const scriptKind = filePath.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
    const sourceFile = ts.createSourceFile(
      filePath,
      content,
      ts.ScriptTarget.Latest,
      true,
      scriptKind
    );

    const linkIdentifiers = getNextLinkIdentifiers(sourceFile);
    if (linkIdentifiers.size === 0) {
      continue;
    }

    const visit = (node) => {
      if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
        const tagName = node.tagName.getText(sourceFile);
        if (linkIdentifiers.has(tagName)) {
          totalLinks += 1;
          if (!hasPrefetchFalse(node.attributes, sourceFile)) {
            const { line, character } = sourceFile.getLineAndCharacterOfPosition(
              node.getStart(sourceFile)
            );
            violations.push({
              file: path.relative(ROOT_DIR, filePath),
              line: line + 1,
              column: character + 1,
              tagName,
            });
          }
        }
      }
      ts.forEachChild(node, visit);
    };

    visit(sourceFile);
  }

  if (violations.length > 0) {
    console.error(
      `Found ${violations.length} <Link> component(s) missing prefetch={false} (checked ${totalLinks} total):`
    );
    for (const v of violations) {
      console.error(`  - ${v.file}:${v.line}:${v.column} (<${v.tagName}>)`);
    }
    process.exit(1);
  }

  console.log(
    `OK: All ${totalLinks} next/link <Link> component(s) in src/ specify prefetch={false}.`
  );
}

main();
