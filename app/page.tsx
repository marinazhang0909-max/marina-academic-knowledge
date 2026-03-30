import Link from 'next/link';
import { getAllCourses } from '@/lib/courses';

export const metadata = {
  title: '所有课程 - 学术知识库',
}

export default async function HomePage() {
  const courses = await getAllCourses();

  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-3xl font-bold text-gray-900 mb-6">课程列表</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <Link
              key={course.id}
              href={`/course/${course.id}`}
              className="block bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-6 border border-gray-200"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {course.title}
              </h3>
              {course.teacher && (
                <p className="text-sm text-gray-600 mb-2">
                  授课教师: {course.teacher}
                </p>
              )}
              {course.semester && (
                <p className="text-sm text-gray-600 mb-3">
                  学期: {course.semester}
                </p>
              )}
              {course.tags && course.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-3">
                  {course.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              {course.summary && (
                <p className="text-sm text-gray-600 line-clamp-3">
                  {course.summary}
                </p>
              )}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
