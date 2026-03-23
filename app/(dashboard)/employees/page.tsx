'use client'

import { useState, useEffect, useMemo } from 'react'
import { mockEmployees } from '@/lib/mockData'
import { Users, Clock, CalendarDays, TrendingUp, UserPlus, Search, ChevronRight, Timer, LogIn, LogOut as LogOutIcon, BarChart3 } from 'lucide-react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend } from 'recharts'

// Generate mock attendance data for employees
const generateAttendanceData = (employeeId: string) => {
  const today = new Date()
  const data = []
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    const dayOfWeek = date.getDay()
    
    // Skip weekends
    if (dayOfWeek === 0 || dayOfWeek === 6) continue
    
    const isPresent = Math.random() > 0.1 // 90% attendance rate
    const checkIn = isPresent ? `0${8 + Math.floor(Math.random() * 2)}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}` : null
    const checkOut = isPresent ? `${17 + Math.floor(Math.random() * 2)}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}` : null
    
    let hoursWorked = 0
    if (checkIn && checkOut) {
      const [inH, inM] = checkIn.split(':').map(Number)
      const [outH, outM] = checkOut.split(':').map(Number)
      hoursWorked = (outH * 60 + outM - inH * 60 - inM) / 60
    }
    
    data.push({
      date: date.toISOString().split('T')[0],
      dayName: ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan'][dayOfWeek],
      checkIn,
      checkOut,
      hoursWorked: Math.round(hoursWorked * 10) / 10,
      isPresent,
      isLate: checkIn ? parseInt(checkIn.split(':')[0]) >= 9 : false,
    })
  }
  
  return data
}

// Monthly hours data
const generateMonthlyHoursData = () => {
  return [
    { month: 'Yan', hours: 168, target: 176 },
    { month: 'Fev', hours: 160, target: 160 },
    { month: 'Mar', hours: 172, target: 176 },
    { month: 'Apr', hours: 165, target: 168 },
    { month: 'May', hours: 170, target: 176 },
    { month: 'Iyn', hours: 158, target: 168 },
  ]
}

// Team attendance overview
const teamAttendanceData = [
  { name: 'Kelganlar', value: 85, color: '#10b981' },
  { name: 'Kech qolganlar', value: 10, color: '#f59e0b' },
  { name: 'Kelmaganlar', value: 5, color: '#ef4444' },
]

export default function EmployeesPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedEmployee, setSelectedEmployee] = useState<string | null>(null)
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const filteredEmployees = mockEmployees.filter(emp =>
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.role.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Calculate team statistics
  const totalEmployees = mockEmployees.length
  const activeEmployees = mockEmployees.filter(e => e.status === 'active').length
  const avgRating = (mockEmployees.reduce((sum, e) => sum + e.rating, 0) / totalEmployees).toFixed(1)
  const totalTasksThisMonth = mockEmployees.reduce((sum, e) => sum + (e.performance?.tasksThisMonth || 0), 0)

  const selectedEmpData = selectedEmployee ? mockEmployees.find(e => e.id === selectedEmployee) : null
  const attendanceData = useMemo(() => 
    mounted && selectedEmployee ? generateAttendanceData(selectedEmployee) : [], 
    [mounted, selectedEmployee]
  )
  const monthlyHoursData = generateMonthlyHoursData()

  // Calculate attendance stats for selected employee
  const presentDays = attendanceData.filter(d => d.isPresent).length
  const lateDays = attendanceData.filter(d => d.isLate).length
  const totalHoursThisMonth = attendanceData.reduce((sum, d) => sum + d.hoursWorked, 0)
  const avgHoursPerDay = presentDays > 0 ? (totalHoursThisMonth / presentDays).toFixed(1) : 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Xodimlar Boshqaruvi</h1>
          <p className="text-muted-foreground mt-1">Xodimlar davomati, ish vaqti va samaradorligini kuzating</p>
        </div>
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <UserPlus className="w-4 h-4" />
              Yangi Xodim
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Yangi Xodim Qo'shish</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Ism Familiya</label>
                <Input placeholder="Ism Familiyani kiriting" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Lavozim</label>
                <Input placeholder="Lavozimni kiriting" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Telefon</label>
                <Input placeholder="+998 90 123 45 67" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <Input placeholder="email@example.com" type="email" />
              </div>
              <Button className="w-full" onClick={() => setShowAddDialog(false)}>
                Saqlash
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Team Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Jami Xodimlar</p>
                <p className="text-2xl font-bold mt-1">{totalEmployees}</p>
                <p className="text-xs text-green-600 mt-1">{activeEmployees} ta faol</p>
              </div>
              <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600">
                <Users className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">O'rtacha Reyting</p>
                <p className="text-2xl font-bold mt-1 flex items-center gap-1">
                  {avgRating}
                  <span className="text-yellow-400 text-lg">★</span>
                </p>
                <p className="text-xs text-muted-foreground mt-1">5 dan</p>
              </div>
              <div className="p-3 rounded-lg bg-yellow-50 dark:bg-yellow-950 text-yellow-600">
                <TrendingUp className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Bu Oy Topshiriqlar</p>
                <p className="text-2xl font-bold mt-1">{totalTasksThisMonth}</p>
                <p className="text-xs text-green-600 mt-1">+12% o'tgan oyga nisbatan</p>
              </div>
              <div className="p-3 rounded-lg bg-green-50 dark:bg-green-950 text-green-600">
                <BarChart3 className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Bugungi Davomat</p>
                <p className="text-2xl font-bold mt-1">85%</p>
                <p className="text-xs text-muted-foreground mt-1">{activeEmployees - 1} ta keldi</p>
              </div>
              <div className="p-3 rounded-lg bg-purple-50 dark:bg-purple-950 text-purple-600">
                <Clock className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Team Attendance Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">Oylik Ish Soatlari (Jamoa)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={monthlyHoursData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }} 
                />
                <Bar dataKey="hours" fill="#3b82f6" name="Ishlangan soat" radius={[4, 4, 0, 0]} />
                <Bar dataKey="target" fill="#e5e7eb" name="Maqsad" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Bugungi Davomat</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={teamAttendanceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {teamAttendanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Legend 
                  formatter={(value) => <span className="text-foreground text-sm">{value}</span>}
                />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="flex items-center gap-2 px-4 py-2 bg-muted rounded-lg max-w-md">
        <Search className="w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Xodim nomi yoki lavozimi bo'yicha qidiring..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 bg-transparent outline-none text-foreground placeholder-muted-foreground"
        />
      </div>

      {/* Employees Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredEmployees.map(emp => {
          const empAttendance = mounted ? generateAttendanceData(emp.id) : []
          const monthlyHours = empAttendance.reduce((sum, d) => sum + d.hoursWorked, 0)
          const presentCount = empAttendance.filter(d => d.isPresent).length
          const attendanceRate = empAttendance.length > 0 ? Math.round((presentCount / empAttendance.length) * 100) : 0
          
          return (
            <Card 
              key={emp.id} 
              className={`cursor-pointer transition-all hover:shadow-lg ${selectedEmployee === emp.id ? 'ring-2 ring-primary' : ''}`}
              onClick={() => setSelectedEmployee(selectedEmployee === emp.id ? null : emp.id)}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <img src={emp.avatar} alt={emp.name} className="w-12 h-12 rounded-full" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{emp.name}</h3>
                    <p className="text-sm text-muted-foreground">{emp.role}</p>
                  </div>
                  <Badge variant={emp.status === 'active' ? 'default' : 'secondary'}>
                    {emp.status === 'active' ? 'Faol' : 'Faol emas'}
                  </Badge>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      Bu oy ishlagan:
                    </span>
                    <span className="font-semibold text-foreground">{Math.round(monthlyHours)} soat</span>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground flex items-center gap-1">
                      <CalendarDays className="w-3.5 h-3.5" />
                      Davomat:
                    </span>
                    <span className={`font-semibold ${attendanceRate >= 90 ? 'text-green-600' : attendanceRate >= 80 ? 'text-yellow-600' : 'text-red-600'}`}>
                      {attendanceRate}%
                    </span>
                  </div>
                  
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Reyting:</span>
                      <span className="font-semibold text-foreground flex items-center gap-1">
                        {emp.rating}
                        <span className="text-yellow-400">★</span>
                      </span>
                    </div>
                    <Progress value={emp.rating * 20} className="h-1.5" />
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Topshiriqlar:</span>
                    <span className="font-semibold text-foreground">{emp.performance?.tasksThisMonth || 0} / {emp.tasksCompleted}</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t flex items-center justify-between">
                  <Link href={`/employees/${emp.id}`} onClick={(e) => e.stopPropagation()}>
                    <Button variant="ghost" size="sm" className="gap-1">
                      Batafsil
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </Link>
                  <div className="text-xs text-muted-foreground">
                    Ishga kirgan: {emp.joinDate}
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Selected Employee Details */}
      {selectedEmpData && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <img src={selectedEmpData.avatar} alt={selectedEmpData.name} className="w-10 h-10 rounded-full" />
              {selectedEmpData.name} - Davomat Tarixi
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Attendance Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-green-50 dark:bg-green-950 rounded-lg p-4">
                <p className="text-sm text-green-600 dark:text-green-400">Kelgan kunlar</p>
                <p className="text-2xl font-bold text-green-700 dark:text-green-300">{presentDays}</p>
              </div>
              <div className="bg-yellow-50 dark:bg-yellow-950 rounded-lg p-4">
                <p className="text-sm text-yellow-600 dark:text-yellow-400">Kech qolgan</p>
                <p className="text-2xl font-bold text-yellow-700 dark:text-yellow-300">{lateDays}</p>
              </div>
              <div className="bg-blue-50 dark:bg-blue-950 rounded-lg p-4">
                <p className="text-sm text-blue-600 dark:text-blue-400">Jami soat</p>
                <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">{Math.round(totalHoursThisMonth)}</p>
              </div>
              <div className="bg-purple-50 dark:bg-purple-950 rounded-lg p-4">
                <p className="text-sm text-purple-600 dark:text-purple-400">O'rtacha/kun</p>
                <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">{avgHoursPerDay} soat</p>
              </div>
            </div>

            {/* Daily Hours Chart */}
            <div>
              <h4 className="font-medium mb-4">Kunlik Ish Soatlari (Oxirgi 30 kun)</h4>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="dayName" stroke="hsl(var(--muted-foreground))" fontSize={10} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} domain={[0, 12]} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                    formatter={(value: number) => [`${value} soat`, 'Ishlagan']}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="hoursWorked" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    dot={{ fill: '#3b82f6', strokeWidth: 2, r: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Recent Attendance Table */}
            <div>
              <h4 className="font-medium mb-4">Oxirgi Davomat Jadvali</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2 px-3 font-medium text-muted-foreground">Sana</th>
                      <th className="text-left py-2 px-3 font-medium text-muted-foreground">Kelish</th>
                      <th className="text-left py-2 px-3 font-medium text-muted-foreground">Ketish</th>
                      <th className="text-left py-2 px-3 font-medium text-muted-foreground">Ishlagan</th>
                      <th className="text-left py-2 px-3 font-medium text-muted-foreground">Holat</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attendanceData.slice(-10).reverse().map((record, idx) => (
                      <tr key={idx} className="border-b last:border-0">
                        <td className="py-2 px-3">{record.date}</td>
                        <td className="py-2 px-3">
                          {record.checkIn ? (
                            <span className="flex items-center gap-1">
                              <LogIn className="w-3.5 h-3.5 text-green-600" />
                              {record.checkIn}
                            </span>
                          ) : '-'}
                        </td>
                        <td className="py-2 px-3">
                          {record.checkOut ? (
                            <span className="flex items-center gap-1">
                              <LogOutIcon className="w-3.5 h-3.5 text-red-600" />
                              {record.checkOut}
                            </span>
                          ) : '-'}
                        </td>
                        <td className="py-2 px-3 font-medium">{record.hoursWorked} soat</td>
                        <td className="py-2 px-3">
                          {!record.isPresent ? (
                            <Badge variant="destructive">Kelmagan</Badge>
                          ) : record.isLate ? (
                            <Badge variant="secondary" className="bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400">Kech qolgan</Badge>
                          ) : (
                            <Badge variant="default" className="bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400">O'z vaqtida</Badge>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
