import fs from "fs";
import path from "path";

export const saveHTML = (filename: string, content: string) => {
  const dir = path.join(__dirname, "../../output");

  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir);
  }

  const filePath = path.join(dir, `${filename}.html`);
  fs.writeFileSync(filePath, content);

  return filePath;
};