import React, { useEffect, useState, useMemo } from "react";
import { useI18n } from "@/lib/i18n";
import { motion, AnimatePresence } from "framer-motion";
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  isSameMonth,
  isSameDay,
  addDays,
  isToday,
  parseISO
} from "date-fns";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Plus,
  X,
  Droplet,
  Leaf,
  Sprout,
  ShieldPlus,
  AlertTriangle,
  Clock,
  CheckCircle2,
  Trash2,
  BellRing
} from "lucide-react";
import { toast } from "sonner";

// Translation dictionary for new terms to ensure fast implementation
const localDict: Record<string, Record<string, string>> = {
  en: {
    farmingCalendar: "Farming Calendar",
    addActivityBtn: "Add Activity",
    noTasksFallback: "No tasks for this day. Enjoy your rest!",
    taskTitle: "Task Title",
    taskDesc: "Description (optional)",
    category: "Category",
    priority: "Priority",
    saveTask: "Save Task",
    deleteTask: "Delete Task",
    markComplete: "Mark Complete",
    markIncomplete: "Mark Incomplete",
    irrigation: "Irrigation",
    fertilizer: "Fertilizer",
    harvest: "Harvest",
    animalCare: "Animal Care",
    low: "Low",
    medium: "Medium",
    high: "High",
    smartSuggestion: "Smart Farming Suggestion",
    suggestionText: "Based on the current season, it's a good time to prepare the soil for upcoming sowing or check irrigation systems.",
    sun: "Sun", mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri", sat: "Sat"
  },
  hi: {
    farmingCalendar: "कृषि कैलेंडर",
    addActivityBtn: "गतिविधि जोड़ें",
    noTasksFallback: "इस दिन के लिए कोई कार्य नहीं। आराम करें!",
    taskTitle: "कार्य का शीर्षक",
    taskDesc: "विवरण (वैकल्पिक)",
    category: "श्रेणी",
    priority: "प्राथमिकता",
    saveTask: "कार्य सहेजें",
    deleteTask: "कार्य मिटाएं",
    markComplete: "पूरा मार्क करें",
    markIncomplete: "अधूरा मार्क करें",
    irrigation: "सिंचाई",
    fertilizer: "उर्वरक",
    harvest: "कटाई",
    animalCare: "पशु देखभाल",
    low: "कम",
    medium: "मध्यम",
    high: "उच्च",
    smartSuggestion: "स्मार्ट कृषि सुझाव",
    suggestionText: "वर्तमान मौसम के आधार पर, आगामी बुवाई के लिए मिट्टी तैयार करने या सिंचाई प्रणालियों की जांच करने का यह अच्छा समय है।",
    sun: "रवि", mon: "सोम", tue: "मंगल", wed: "बुध", thu: "गुरु", fri: "शुक्र", sat: "शनि"
  }
};

type Category = "Irrigation" | "Fertilizer" | "Harvest" | "Animal Care";
type Priority = "Low" | "Medium" | "High";

interface Task {
  id: string;
  title: string;
  description: string;
  category: Category;
  priority: Priority;
  date: string; // YYYY-MM-DD
  completed: boolean;
}

const CATEGORY_STYLES: Record<Category, { icon: React.ElementType; color: string; bg: string }> = {
  Irrigation: { icon: Droplet, color: "text-blue-500", bg: "bg-blue-100 dark:bg-blue-500/20" },
  Fertilizer: { icon: Leaf, color: "text-amber-500", bg: "bg-amber-100 dark:bg-amber-500/20" },
  Harvest: { icon: Sprout, color: "text-emerald-500", bg: "bg-emerald-100 dark:bg-emerald-500/20" },
  "Animal Care": { icon: ShieldPlus, color: "text-purple-500", bg: "bg-purple-100 dark:bg-purple-500/20" },
};

const PRIORITY_COLORS: Record<Priority, string> = {
  Low: "text-slate-500 bg-slate-100 dark:bg-slate-800",
  Medium: "text-orange-600 bg-orange-100 dark:bg-orange-900/30",
  High: "text-red-600 bg-red-100 dark:bg-red-900/30",
};

export default function FarmingCalendar() {
  const { t, language } = useI18n();
  const lang = language === "hi" ? "hi" : "en";
  const getDict = (key: string) => localDict[lang][key] || key;

  // Calendar State
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  
  // Task State
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalDate, setModalDate] = useState(new Date());

  // Form State
  const [formTitle, setFormTitle] = useState("");
  const [formDesc, setFormDesc] = useState("");
  const [formCategory, setFormCategory] = useState<Category>("Irrigation");
  const [formPriority, setFormPriority] = useState<Priority>("Medium");
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

  // Load Tasks on Mount
  useEffect(() => {
    const stored = localStorage.getItem("agrimitrr_tasks");
    if (stored) {
      setTasks(JSON.parse(stored));
    } else {
      // Dummy data
      const dummy: Task[] = [
        { id: "1", title: "Water Wheat Crop", description: "Use drip irrigation for 2 hours.", category: "Irrigation", priority: "High", date: format(new Date(), "yyyy-MM-dd"), completed: false }
      ];
      setTasks(dummy);
      localStorage.setItem("agrimitrr_tasks", JSON.stringify(dummy));
    }

    // Request Notification Permission
    if ("Notification" in window) {
      Notification.requestPermission();
    }
  }, []);

  // Check for notifications today
  useEffect(() => {
    if (tasks.length === 0) return;
    const todayStr = format(new Date(), "yyyy-MM-dd");
    
    // Have we notified today? (rough check via session storage to prevent spamming)
    const notified = sessionStorage.getItem(`notified_${todayStr}`);
    if (!notified) {
      const todaysTasks = tasks.filter(t => t.date === todayStr && !t.completed);
      if (todaysTasks.length > 0) {
        if (Notification.permission === "granted") {
          new Notification("AgriMitrr Reminders", {
            body: `You have ${todaysTasks.length} pending farming task(s) today.`,
            icon: "/favicon.ico" // assuming there is a favicon 
          });
        }
        toast.info(`You have ${todaysTasks.length} pending task(s) today!`);
        sessionStorage.setItem(`notified_${todayStr}`, "true");
      }
    }
  }, [tasks]);

  const saveTasks = (newTasks: Task[]) => {
    setTasks(newTasks);
    localStorage.setItem("agrimitrr_tasks", JSON.stringify(newTasks));
  };

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const onDateClick = (day: Date) => setSelectedDate(day);

  const openTaskModal = (date: Date = selectedDate, editTask?: Task) => {
    setModalDate(date);
    if (editTask) {
      setEditingTaskId(editTask.id);
      setFormTitle(editTask.title);
      setFormDesc(editTask.description);
      setFormCategory(editTask.category);
      setFormPriority(editTask.priority);
    } else {
      setEditingTaskId(null);
      setFormTitle("");
      setFormDesc("");
      setFormCategory("Irrigation");
      setFormPriority("Medium");
    }
    setIsModalOpen(true);
  };

  const submitTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) {
      toast.error("Title is required");
      return;
    }

    const newTask: Task = {
      id: editingTaskId || crypto.randomUUID(),
      title: formTitle.trim(),
      description: formDesc.trim(),
      category: formCategory,
      priority: formPriority,
      date: format(modalDate, "yyyy-MM-dd"),
      completed: false,
    };

    if (editingTaskId) {
      saveTasks(tasks.map(t => t.id === editingTaskId ? { ...t, ...newTask, completed: t.completed } : t));
      toast.success("Task updated!");
    } else {
      saveTasks([...tasks, newTask]);
      toast.success("Task added!");
    }
    setIsModalOpen(false);
  };

  const toggleComplete = (id: string) => {
    saveTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    saveTasks(tasks.filter(t => t.id !== id));
    toast.success("Task deleted!");
  };

  // Build Calendar Grid
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const dateFormat = "MMMM yyyy";
  const dayNames = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

  const daysRender = [];
  let day = startDate;
  let formattedDate = "";

  while (day <= endDate) {
    for (let i = 0; i < 7; i++) {
      formattedDate = format(day, "d");
      const cloneDay = day;
      const dayStr = format(cloneDay, "yyyy-MM-dd");
      
      const dayTasks = tasks.filter(t => t.date === dayStr);
      const isCurrentMonth = isSameMonth(day, monthStart);
      const isTodayDate = isToday(day);
      const isSelected = isSameDay(day, selectedDate);

      daysRender.push(
        <div
          key={day.toString()}
          onClick={() => onDateClick(cloneDay)}
          onDoubleClick={() => openTaskModal(cloneDay)}
          className={`min-h-[80px] sm:min-h-[100px] border border-border/40 p-1 sm:p-2 cursor-pointer transition-all ${
            !isCurrentMonth ? "bg-muted/30 text-muted-foreground/50" : "bg-card hover:bg-muted/50 text-foreground"
          } ${isSelected ? "ring-2 ring-primary ring-inset" : ""}
          ${isTodayDate ? "bg-primary/5 font-semibold" : ""} rounded-md flex flex-col`}
        >
          <div className="flex justify-between items-start mb-1">
            <span className={`w-7 h-7 flex items-center justify-center rounded-full text-xs sm:text-sm ${isTodayDate ? 'bg-primary text-primary-foreground' : ''}`}>
              {formattedDate}
            </span>
            {dayTasks.length > 0 && (
              <span className="text-[10px] font-medium bg-secondary text-secondary-foreground px-1.5 py-0.5 rounded-full">
                {dayTasks.length}
              </span>
            )}
          </div>
          <div className="flex-1 overflow-y-auto w-full no-scrollbar space-y-1">
            {dayTasks.slice(0, 3).map(task => {
              const CatIcon = CATEGORY_STYLES[task.category].icon;
              return (
                <div key={task.id} className={`text-[10px] sm:text-xs truncate px-1 py-0.5 rounded flex items-center gap-1 ${task.completed ? 'opacity-50 line-through' : ''} ${CATEGORY_STYLES[task.category].bg} ${CATEGORY_STYLES[task.category].color}`}>
                  <CatIcon className="w-3 h-3 flex-shrink-0" />
                  <span className="truncate">{task.title}</span>
                </div>
              );
            })}
            {dayTasks.length > 3 && (
              <div className="text-[10px] text-muted-foreground pl-1">+{dayTasks.length - 3} more</div>
            )}
          </div>
        </div>
      );
      day = addDays(day, 1);
    }
  }

  const selectedDayTasks = tasks.filter(t => t.date === format(selectedDate, "yyyy-MM-dd"));

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 pb-20 sm:pb-6 relative h-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-border pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <CalendarDays className="w-7 h-7 text-primary" />
            {getDict("farmingCalendar")}
          </h1>
          <p className="text-muted-foreground text-sm mt-1">{format(currentDate, dateFormat)}</p>
        </div>
        <button
          onClick={() => openTaskModal(selectedDate)}
          className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-lg font-medium flex items-center gap-2 shadow-sm transition-all shadow-primary/20 hover:shadow-primary/40 active:scale-95 whitespace-nowrap"
        >
          <Plus className="w-5 h-5" />
          {getDict("addActivityBtn")}
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Calendar Grid Section */}
        <div className="xl:col-span-3 bg-card border border-border shadow-sm rounded-xl overflow-hidden p-2 sm:p-4">
          {/* Header Controls */}
          <div className="flex justify-between items-center mb-4 px-2">
            <h2 className="text-lg font-bold">{format(currentDate, dateFormat)}</h2>
            <div className="flex items-center gap-2">
              <button onClick={prevMonth} className="p-2 hover:bg-muted rounded-full transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setCurrentDate(new Date())} 
                className="text-sm font-medium px-3 py-1 hover:bg-muted rounded-md transition-colors"
              >
                Today
              </button>
              <button onClick={nextMonth} className="p-2 hover:bg-muted rounded-full transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Days of week */}
          <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-2">
            {dayNames.map(d => (
              <div key={d} className="text-center font-medium text-xs sm:text-sm text-muted-foreground uppercase py-1">
                {getDict(d)}
              </div>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-7 gap-1 sm:gap-2">
            {daysRender}
          </div>
        </div>

        {/* Sidebar / Daily View */}
        <div className="xl:col-span-1 space-y-4">
          {/* Selected Date Header */}
          <div className="bg-card border border-border shadow-sm rounded-xl p-4 sticky top-4">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-border">
              <div>
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  {format(selectedDate, "MMM d, yyyy")}
                </h3>
                {isToday(selectedDate) && <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium inline-block mt-1">Today</span>}
              </div>
            </div>

            {/* Task Checklist */}
            <div className="space-y-3 max-h-[400px] overflow-y-auto no-scrollbar pb-2">
              {selectedDayTasks.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Droplet className="w-12 h-12 mx-auto mb-2 opacity-20" />
                  <p className="text-sm">{getDict("noTasksFallback")}</p>
                </div>
              ) : (
                <AnimatePresence>
                  {selectedDayTasks.map(task => {
                    const CatIcon = CATEGORY_STYLES[task.category].icon;
                    return (
                      <motion.div
                        key={task.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        onClick={() => openTaskModal(selectedDate, task)}
                        className={`group relative p-3 rounded-lg border transition-all cursor-pointer ${
                          task.completed ? "bg-muted/50 border-border/50" : "bg-card border-border hover:border-primary/50 shadow-sm"
                        }`}
                      >
                        <div className="flex gap-3">
                          <button 
                            onClick={(e) => { e.stopPropagation(); toggleComplete(task.id); }}
                            className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                              task.completed ? "bg-primary border-primary text-primary-foreground" : "border-muted-foreground hover:border-primary"
                            }`}
                          >
                            {task.completed && <CheckCircle2 className="w-3.5 h-3.5" />}
                          </button>
                          
                          <div className={`flex-1 ${task.completed ? "opacity-60" : ""}`}>
                            <div className="flex items-start justify-between gap-2">
                              <h4 className={`text-sm font-semibold ${task.completed ? "line-through text-muted-foreground" : "text-foreground"}`}>
                                {task.title}
                              </h4>
                              <button 
                                onClick={(e) => deleteTask(task.id, e)}
                                className="opacity-0 group-hover:opacity-100 text-destructive/70 hover:text-destructive transition-opacity"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            
                            {task.description && (
                              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{task.description}</p>
                            )}
                            
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              <span className={`text-[10px] flex items-center gap-1 font-medium px-1.5 py-0.5 rounded-full ${CATEGORY_STYLES[task.category].bg} ${CATEGORY_STYLES[task.category].color}`}>
                                <CatIcon className="w-3 h-3" />
                                {getDict(task.category.toLowerCase().replace(" ", ""))} {/* roughly match keys */}
                              </span>
                              <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${PRIORITY_COLORS[task.priority]}`}>
                                {getDict(task.priority.toLowerCase())}
                              </span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              )}
            </div>

            {/* Smart Farming Suggestion */}
            <div className="mt-6 bg-gradient-to-br from-emerald-50 to-green-100 dark:from-emerald-950/40 dark:to-green-900/40 rounded-xl p-4 border border-emerald-200 dark:border-emerald-800">
              <h4 className="text-sm font-bold text-emerald-800 dark:text-emerald-400 flex items-center gap-2 mb-2">
                <BellRing className="w-4 h-4" />
                {getDict("smartSuggestion")}
              </h4>
              <p className="text-xs text-emerald-700 dark:text-emerald-300 leading-relaxed">
                {getDict("suggestionText")}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Task Modal (Custom Tailwind + Framer Motion for speed & isolation) */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center pt-10 px-4 sm:pt-0">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />
            
            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-card border border-border rounded-xl shadow-lg shadow-black/10 overflow-hidden"
            >
              <div className="flex items-center justify-between p-4 border-b border-border bg-muted/30">
                <h3 className="text-lg font-bold text-foreground">
                  {editingTaskId ? "Edit Task" : "Add Task"}
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="text-muted-foreground hover:bg-muted p-1.5 rounded-md transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={submitTask} className="p-4 space-y-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-foreground">{getDict("taskTitle")}</label>
                  <input
                    type="text"
                    required
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="e.g. Water the crops"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-foreground">{getDict("taskDesc")}</label>
                  <textarea
                    value={formDesc}
                    onChange={(e) => setFormDesc(e.target.value)}
                    className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
                    placeholder="Add details..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-foreground">{getDict("category")}</label>
                    <select
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value as Category)}
                      className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <option value="Irrigation">{getDict("irrigation")}</option>
                      <option value="Fertilizer">{getDict("fertilizer")}</option>
                      <option value="Harvest">{getDict("harvest")}</option>
                      <option value="Animal Care">{getDict("animalCare")}</option>
                    </select>
                  </div>
                  
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-foreground">{getDict("priority")}</label>
                    <select
                      value={formPriority}
                      onChange={(e) => setFormPriority(e.target.value as Priority)}
                      className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <option value="Low">{getDict("low")}</option>
                      <option value="Medium">{getDict("medium")}</option>
                      <option value="High">{getDict("high")}</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-end gap-2 border-t border-border mt-4">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-medium hover:bg-muted rounded-md transition-colors">
                    Cancel
                  </button>
                  <button type="submit" className="px-4 py-2 text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 rounded-md shadow transition-colors">
                    {getDict("saveTask")}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
