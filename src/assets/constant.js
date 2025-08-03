import { BarChart3, Calendar, CreditCard, DollarSign, Eye, FileText, LayoutDashboard, 
    MessagesSquare, Package, Settings, ShoppingBag, ShoppingCart, User, Users } from "lucide-react";


 export const menuItems = [
  {
    id: "dashboard",
    icon: LayoutDashboard,
    label: "Dashboard",
    badge: "New",
  },
  {
    id: "analytics",
    icon: BarChart3,
    label: "Analytics",
    submenu: [
      { id: "overview", label: "Overview" },
      { id: "reports", label: "Reports" },
      { id: "insight", label: "Insights" },
    ],
  },
  {
    id: "users",
    icon: Users,
    label: "Users",
    count: "2.9k",
    submenu: [
      { id: "all-users", label: "All Users" },
      { id: "roles", label: "Roles & Permissions" },
      { id: "activity", label: "User Activity" },
    ],
  },
  {
    id: "e-commerce",
    icon: ShoppingBag,
    label: "E-commerce",
    submenu: [
      { id: "products", label: "Products" },
      { id: "orders", label: "Orders" },
      { id: "customers", label: "Customers" },
    ],
  },
  {
    id: "inventory",
    icon: Package,
    label: "Inventory",
    count: "952",
  },
  {
    id: "transactions",
    icon: CreditCard,
    label: "Transactions",
  },
  {
    id: "messages",
    icon: MessagesSquare,
    label: "Messages",
    badge: "12",
  },
  {
    id: "calender",
    icon: Calendar,
    label: "Calender",
  },
  {
    id: "reports",
    icon: FileText,
    label: "Report",
  },
  {
    id: "settings",
    icon: Settings,
    label: "Settings",
  },
];

export const stats =[
  {
    title: "Total Revenue",
    value: "$12.3k",
    change: "+12.5%",
    trend: 'up',
    icon: DollarSign,
    color: "from-emerald-500 to-teal-600",
    bgColor: 'bg-emerald-50 dark:bg-emerald-900/20',
    textColor: 'text-emerald-600 dark:text-emerald-400',
  },
  {
    title: "Active Users",
    value: "8,623",
    change: "+8.5%",
    trend: 'up',
    icon: Users,
    color: "from-purple-500 to-pink-600",
    bgColor: 'bg-purple-50 dark:bg-purple-900/20',
    textColor: 'text-purple-600 dark:text-purple-400',
  },
  {
    title: "Total Orders",
    value: "3,623",
    change: "+18.5%",
    trend: 'up',
    icon: ShoppingCart,
    color: "from-purple-500 to-pink-600",
    bgColor: 'bg-purple-50 dark:bg-purple-900/20',
    textColor: 'text-purple-600 dark:text-purple-400',
  },
  {
    title: "Page Views",
    value: "96,623",
    change: "-3.1%",
    trend: 'down',
    icon: Eye,
    color: "from-orange-500 to-red-600",
    bgColor: 'bg-orange-50 dark:bg-orange-900/20',
    textColor: 'text-orange-600 dark:text-orange-400',
  },

]

export const data = [
  
  {month: "Jan", revenue: 45000, expenses: 35000},
  { month: "Feb", revenue: 48000, expenses: 37000 },
  { month: "Mar", revenue: 52000, expenses: 40000 },
  { month: "Apr", revenue: 60000, expenses: 45000 },
  { month: "May", revenue: 70000, expenses: 50000 },
  { month: "Jun", revenue: 80000, expenses: 55000 },
  { month: "Jul", revenue: 90000, expenses: 60000 },
  { month: "Aug", revenue: 95000, expenses: 65000 },
  { month: "Sep", revenue: 100000, expenses: 70000 },
  { month: "Oct", revenue: 110000, expenses: 75000 },
  { month: "Nov", revenue: 120000, expenses: 80000 },
  { month: "Dec", revenue: 130000, expenses: 85000 }
]
export const data2 = [
  {name: "Electronics", value: 40, color: "#4CAF50"},
  {name: "Clothing", value: 30, color: "#2196F3"},
  {name: "Home & Kitchen", value: 20, color: "#FF9800"},
  {name: "Books", value: 10, color: "#9C27B0"},
  {name: "Toys", value: 5, color: "#E91E63"},
]

export const recentOrders = [
  {
    id: "ORD12345",
    customer: "Parsa",
    product: "Wireless Headphones",
    amount: "$99.99",
    status: "completed",
    date: "2023-10-01"
  },
  {
    id: "ORD12346",
    customer: "Ziaulhaq",
    product: "Smartphone Case",
    amount: "$19.99",
    status: "pending",
    date: "2023-10-02"
  },
  {
    id: "ORD12347",
    customer: "John Doe",
    product: "Bluetooth Speaker",
    amount: "$49.99",
    status: "cancelled",
    date: "2023-10-03"
  },
  {
    id: "ORD12348",
    customer: "Jane Smith",
    product: "Laptop Stand",
    amount: "$29.99",
    status: "completed",
    date: "2023-10-04"
  },

]

export const topProducts = [
  {
    name: "Wireless Headphones",
    sales: 6500,
    revenue: '$20354 ',
    trend: 'up',
    change: '+9%',
  },
  {
    name: "Smartphone Case",
    sales: 4500,
    revenue: '$14500',
    trend: 'down',
    change: '-3%',
  },
  {
    name: "Bluetooth Speaker",
    sales: 3000,
    revenue: '$12000',
    trend: 'up',
    change: '+5%',
  },
  {
    name: "Laptop Stand",
    sales: 2000,
    revenue: '$8000',
    trend: 'up',
    change: '+12%',
  },
]

export const activities = [
  {
    id: 1,
    type: "user",
    icon: User,
    title: "New User Registered",
    description: "A new user has registered on our platform.",
    time: "2 minutes ago",
    color: "text-blue-500",
    bgColor:"bg-blue-100 dark:bg-blue-900/30",
  },
  {
    id: 2,
    type: "user",
    icon: User,
    title: "User Logged In",
    description: "A user has logged in to our platform.",
    time: "10 minutes ago",
    color: "text-blue-500",
    bgColor:"bg-blue-100 dark:bg-blue-900/30",
  },
  {
    id: 3,
    type: "order",
    icon: ShoppingCart,
    title: "New Order Placed",
    description: "A new order has been placed by a customer.",
    time: "30 minutes ago",
    color: "text-green-500",
    bgColor:"bg-green-100 dark:bg-green-900/30",
  },
  {
    id: 4,
    type: "order",
    icon: ShoppingCart,
    title: "Order Shipped",
    description: "An order has been shipped to the customer.",
    time: "1 hour ago",
    color: "text-green-500",
    bgColor:"bg-green-100 dark:bg-green-900/30",
  },
  {
    id: 5,
    type: "system",
    icon: Settings,
    title: "System Update",
    description: "A system update has been applied successfully.",
    time: "2 hours ago",
    color: "text-yellow-500",
    bgColor:"bg-yellow-100 dark:bg-yellow-900/30",
  },
  {
    id: 6,
    type: "system",
    icon: Settings,
    title: "Backup Completed",
    description: "A backup of the system has been completed.",
    time: "3 hours ago",
    color: "text-yellow-500",
    bgColor:"bg-yellow-100 dark:bg-yellow-900/30",
  },
]