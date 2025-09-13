
import { TaskCard } from "@/components/shared/task-card";

const tasks = [
    {
      image: {
        src: "https://picsum.photos/200/200?random=1",
        alt: "Woman feeling energetic",
        hint: "energetic woman"
      },
      mainTask: "ПЕРВАЯ ЗАДАЧА",
      subTask: "наполнить тело энергией",
      description: "Вошли в медитацию и поменяли ритм работы своей нервной системы",
      taskNumber: 1
    },
    {
      image: {
        src: "https://picsum.photos/200/200?random=2",
        alt: "Woman thinking about money",
        hint: "woman money"
      },
      mainTask: "ВТОРАЯ ЗАДАЧА",
      subTask: "активировать денежный поток",
      description: "Вошли в режим медитации и активировали сердечный энергоцентр",
      taskNumber: 1
    },
    {
      image: {
        src: "https://picsum.photos/200/200?random=3",
        alt: "Woman making a choice",
        hint: "woman choice"
      },
      mainTask: "ТРЕТЬЯ ЗАДАЧА",
      subTask: "сделать выбор в сложной ситуации",
      description: "Вошли в режим медитации и активировали энергоцентр макушки головы",
      taskNumber: 1
    }
];

export default function TaskCardPage() {
    return (
        <div className="min-h-screen bg-gray-200 dark:bg-gray-800 flex items-center justify-center py-16 px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {tasks.map((task, index) => (
                    <TaskCard key={index} {...task} />
                ))}
            </div>
        </div>
    );
}
