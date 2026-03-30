import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';

const contentDirectory = path.join(process.cwd(), 'content');

export interface CourseData {
  id: string;
  title: string;
  teacher?: string;
  semester?: string;
  tags?: string[];
  summary?: string;
  modules?: {
    id: string;
    type: 'classroom-summary' | 'core-concepts' | 'extended-reading' | 'self-reflection';
    title: string;
    content: string;
  }[];
}

export interface ContentData {
  id: string;
  date?: string;
  title: string;
  teacher?: string;
  semester?: string;
  tags?: string[];
  type?: string;
  contentHtml: string;
  summary?: string;
}

export function getAllCourseIds() {
  const fileNames = fs.readdirSync(contentDirectory);
  return fileNames.map((fileName) => {
    return {
      params: {
        id: fileName.replace(/\.md$/, ''),
      },
    };
  });
}

export async function getCourseData(id: string): Promise<CourseData> {
  const fullPath = path.join(contentDirectory, `${id}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');

  const matterResult = matter(fileContents);

  // Parse modules from content
  const modules = parseModules(matterResult.content);

  return {
    id,
    title: matterResult.data.title || '',
    teacher: matterResult.data.teacher || '',
    semester: matterResult.data.semester || '',
    tags: matterResult.data.tags || [],
    summary: matterResult.data.summary || '',
    modules,
  };
}

function parseModules(content: string) {
  const moduleRegex = /##\s+(.+?)\s+\((.+?)\)[\r\n]+([\s\S]+?)(?=##\s+|$)/g;
  const modules = [];
  let match;

  while ((match = moduleRegex.exec(content)) !== null) {
    modules.push({
      id: `module-${modules.length}`,
      type: match[2] as any,
      title: match[1],
      content: match[3].trim(),
    });
  }

  return modules;
}

export function getAllCourses(): Promise<CourseData[]> {
  const fileNames = fs.readdirSync(contentDirectory);
  const allCoursesData = fileNames.map((fileName) => {
    const id = fileName.replace(/\.md$/, '');
    const fullPath = path.join(contentDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const matterResult = matter(fileContents);

    return {
      id,
      title: matterResult.data.title || '',
      teacher: matterResult.data.teacher || '',
      semester: matterResult.data.semester || '',
      tags: matterResult.data.tags || [],
      summary: matterResult.data.summary || '',
    };
  });

  return Promise.resolve(allCoursesData);
}
