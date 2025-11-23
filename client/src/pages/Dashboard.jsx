import { useAuth } from "../context/AuthContext";
import TodoList from "../components/TodoList";
import HabitTracker from "../components/HabitTracker";
import Journal from "../components/Journal";
import AIChat from "../components/AIChat";



export default function Dashboard() {
  const { user, logout } = useAuth();
  return (
    <div className="w-full max-w-4xl mx-auto">
      <TodoList />
    </div>
  );
}
