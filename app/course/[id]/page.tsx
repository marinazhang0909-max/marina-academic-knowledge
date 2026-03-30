import Link from 'next/link';
import { getCourseData, getAllCourseIds } from '@/lib/courses';

export async function generateStaticParams() {
  const paths = getAllCourseIds();
  return paths.map((path) => ({
    id: path.params.id,
  }));
}

export async function generateMetadata({ params }: { params: { id: string } }) {
  const course = await getCourseData(params.id);

  return {
    title: `${course.title} - 学术知识库`,
    description: course.summary,
  };
}

export default async function CoursePage({ params }: { params: { id: string } }) {
  const course = await getCourseData(params.id);

  const moduleTypeLabels: Record<string, string> = {
    'classroom-summary': '课堂总结',
    'core-concepts': '核心概念',
    'extended-reading': '延伸阅读',
    'self-reflection': '自我反思',
  };

  return (
    <article className="space-y-8">
      <header className="border-b pb-6">
        <Link
          href="/"
          className="inline-block text-sm text-blue-600 hover:text-blue-800 mb-4"
        >
          ← 返回课程列表
        </Link>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {course.title}
        </h1>
        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
          {course.teacher && (
            <span>授课教师: {course.teacher}</span>
          )}
          {course.semester && (
            <span>学期: {course.semester}</span>
          )}
        </div>
        {course.tags && course.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {course.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {course.summary && (
        <section className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">课程简介</h2>
          <p className="text-gray-700">{course.summary}</p>
        </section>
      )}

      {course.modules && course.modules.length > 0 && (
        <section className="space-y-8">
          {course.modules.map((module) => (
            <div
              key={module.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
            >
              <div className="bg-gray-50 px-6 py-4 border-b">
                <span className="inline-block px-2 py-1 bg-gray-200 text-gray-700 text-xs rounded mr-2">
                  {moduleTypeLabels[module.type] || module.type}
                </span>
                <h3 className="text-xl font-semibold text-gray-900 inline">
                  {module.title}
                </h3>
              </div>
              <div className="px-6 py-4 prose prose-blue max-w-none">
                <div
                  dangerouslySetInnerHTML={{ __html: module.content }}
                />
              </div>
            </div>
          ))}
        </section>
      )}

      {!course.modules || course.modules.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          暂无内容
        </div>
      )}
    </article>
  );
}
