'use client'

import { mockEmployees } from '@/lib/mockData'
import { useParams, useRouter } from 'next/navigation'
import { Mail, Phone, Calendar, ArrowLeft, Clock, LogIn, LogOut as LogOutIcon, TrendingUp, Award, Timer } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'

// Generate mock attendance data
const generateMonthlyAttendance = () => {
  return [
    { month: 'Yan', kelgan: 22, kechikkan: 2, kelmagan: 1 },
    { month: 'Fev', kelgan: 20, kechikkan: 1, kelmagan: 0 },
    { month: 'Mar', kelgan: 21, kechikkan: 3, kelmagan: 2 },
    { month: 'Apr', kelgan: 19, kechikkan: 2, kelmagan: 1 },
    { month: 'May', kelgan: 22, kechikkan: 1, kelmagan: 0 },
    { month: 'Iyn', kelgan: 18, kechikkan: 2, kelmagan: 2 },
  ]
}

const generateDailyHours = () => {
  const days = ['Dush', 'Sesh', 'Chor', 'Pay', 'Jum']
  return days.map(day => ({
    day,
    soat: 7 + Math.random() * 3,
    target: 8,
  }))
}

const generateWeeklyPerformance = () => {
  return [
    { hafta: '1-hafta', topshiriq: 8, nuqson: 1 },
    { hafta: '2-hafta', topshiriq: 10, nuqson: 0 },
    { hafta: '3-hafta', topshiriq: 7, nuqson: 2 },
    { hafta: '4-hafta', topshiriq: 12, nuqson: 1 },
  ]
}

export default function EmployeeDetailPage() {
  const params = useParams()
  const router = useRouter()
  const employeeId = params.id as string
  const employee = mockEmployees.find(e => e.id === employeeId)

  if (!employee) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground mb-4">Xodim topilmadi</p>
        <Button onClick={() => router.back()}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Orqaga Qaytish
        </Button>
      </div>
    )
  }

  const monthlyAttendance = generateMonthlyAttendance()
  const dailyHours = generateDailyHours()
  const weeklyPerformance = generateWeeklyPerformance()

  // Calculate stats
  const totalWorkDays = monthlyAttendance.reduce((sum, m) => sum + m.kelgan + m.kechikkan + m.kelmagan, 0)
  const presentDays = monthlyAttendance.reduce((sum, m) => sum + m.kelgan, 0)
  const lateDays = monthlyAttendance.reduce((sum, m) => sum + m.kechikkan, 0)
  const absentDays = monthlyAttendance.reduce((sum, m) => sum + m.kelmagan, 0)
  const attendanceRate = Math.round((presentDays / totalWorkDays) * 100)

  const attendancePieData = [
    { name: "O'z vaqtida", value: presentDays, color: '#10b981' },
    { name: 'Kechikkan', value: lateDays, color: '#f59e0b' },
    { name: 'Kelmagan', value: absentDays, color: '#ef4444' },
  ]

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Button variant="ghost" onClick={() => router.back()} className="gap-2">
        <ArrowLeft className="w-4 h-4" />
        Xodimlarga Qaytish
      </Button>

      {/* Header Card */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-start gap-6">
            <img
              src={employee.avatar}
              alt={employee.name}
              className="w-24 h-24 rounded-xl"
            />
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-foreground">{employee.name}</h1>
                <Badge variant={employee.status === 'active' ? 'default' : 'secondary'}>
                  {employee.status === 'active' ? 'Faol' : 'Faol emas'}
                </Badge>
              </div>
              <p className="text-lg text-muted-foreground">{employee.role}</p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                <div>
                  <p className="text-sm text-muted-foreground">Reyting</p>
                  <p className="text-2xl font-bold text-foreground flex items-center gap-1 mt-1">
                    {employee.rating}
                    <span className="text-yellow-400">★</span>
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Davomat</p>
                  <p className={`text-2xl font-bold mt-1 ${attendanceRate >= 90 ? 'text-green-600' : 'text-yellow-600'}`}>
                    {attendanceRate}%
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Ishga Kirgan</p>
                  <p className="text-lg font-semibold text-foreground mt-1">{employee.joinDate}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Jami Topshiriqlar</p>
                  <p className="text-2xl font-bold text-foreground mt-1">{employee.tasksCompleted}</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-50 dark:bg-green-950 text-green-600">
                <LogIn className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Kelgan Kunlar</p>
                <p className="text-xl font-bold text-green-600">{presentDays}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-yellow-50 dark:bg-yellow-950 text-yellow-600">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Kechikkan</p>
                <p className="text-xl font-bold text-yellow-600">{lateDays}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-red-50 dark:bg-red-950 text-red-600">
                <LogOutIcon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Kelmagan</p>
                <p className="text-xl font-bold text-red-600">{absentDays}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600">
                <Timer className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">O'rtacha Soat/Kun</p>
                <p className="text-xl font-bold text-blue-600">8.2</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Attendance Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Oylik Davomat</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={monthlyAttendance}>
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
                <Legend />
                <Bar dataKey="kelgan" fill="#10b981" name="Kelgan" radius={[4, 4, 0, 0]} />
                <Bar dataKey="kechikkan" fill="#f59e0b" name="Kechikkan" radius={[4, 4, 0, 0]} />
                <Bar dataKey="kelmagan" fill="#ef4444" name="Kelmagan" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Attendance Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Davomat Taqsimoti</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={attendancePieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {attendancePieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Legend formatter={(value) => <span className="text-foreground text-sm">{value}</span>} />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Second Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Hours Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Bu Hafta Ish Soatlari</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={dailyHours}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} domain={[0, 12]} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                  formatter={(value: number) => [`${value.toFixed(1)} soat`, 'Ishlagan']}
                />
                <Bar dataKey="soat" fill="#3b82f6" name="Ishlagan" radius={[4, 4, 0, 0]} />
                <Bar dataKey="target" fill="#e5e7eb" name="Maqsad" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Weekly Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Haftalik Samaradorlik</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={weeklyPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="hafta" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="topshiriq" stroke="#3b82f6" strokeWidth={2} name="Topshiriqlar" />
                <Line type="monotone" dataKey="nuqson" stroke="#ef4444" strokeWidth={2} name="Nuqsonlar" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Contact & Performance Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Contact Info */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Aloqa Ma'lumotlari</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
              <Mail className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="text-foreground font-medium">{employee.email}</p>
              </div>
            </div>
            {employee.phone && (
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
                <Phone className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Telefon</p>
                  <p className="text-foreground font-medium">{employee.phone}</p>
                </div>
              </div>
            )}
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
              <Calendar className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Ishga Kirgan Sana</p>
                <p className="text-foreground font-medium">{employee.joinDate}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Performance Stats */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Bu Oylik Ko'rsatkichlar</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm text-muted-foreground">Topshiriqlar</span>
                <span className="font-medium">{employee.performance?.tasksThisMonth || 0}</span>
              </div>
              <Progress value={(employee.performance?.tasksThisMonth || 0) * 2.5} className="h-2" />
            </div>
            
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm text-muted-foreground">Nuqsonlar</span>
                <span className="font-medium text-red-600">{employee.performance?.defectsThisMonth || 0}</span>
              </div>
              <Progress value={(employee.performance?.defectsThisMonth || 0) * 10} className="h-2 [&>div]:bg-red-500" />
            </div>
            
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm text-muted-foreground">Sifat Balli</span>
                <span className="font-medium text-green-600">{employee.performance?.qualityScore || 0}</span>
              </div>
              <Progress value={(employee.performance?.qualityScore || 0) * 20} className="h-2 [&>div]:bg-green-500" />
            </div>
            
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm text-muted-foreground">O'rtacha Vaqt/Topshiriq</span>
                <span className="font-medium">{employee.performance?.avgTimePerTask || 0} daqiqa</span>
              </div>
              <Progress value={Math.min((employee.performance?.avgTimePerTask || 0) * 1.5, 100)} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
