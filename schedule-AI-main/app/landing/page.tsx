"use client"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AnimatedCard } from "@/components/ui/animated-card"
import { AnimatedButton } from "@/components/ui/animated-button"
import {
  Calendar,
  BarChart3,
  Users,
  Clock,
  CheckCircle,
  Zap,
  GraduationCap,
  ArrowRight,
  Sparkles,
  Target,
  Shield,
} from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { motion } from "framer-motion"

export default function LandingPage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const features = [
    {
      icon: Calendar,
      title: "Smart Scheduling",
      description:
        "Intelligent timetable generation that considers room availability, faculty preferences, and student requirements.",
      color: "bg-blue-100 text-blue-600",
      delay: 0.1,
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description:
        "Comprehensive reports and insights to optimize resource utilization and identify scheduling conflicts.",
      color: "bg-blue-100 text-blue-600",
      delay: 0.2,
    },
    {
      icon: Users,
      title: "Multi-User Collaboration",
      description:
        "Seamless coordination between administrators, faculty, and department heads with role-based access.",
      color: "bg-blue-100 text-blue-600",
      delay: 0.3,
    },
    {
      icon: Zap,
      title: "Real-time Optimization",
      description: "Dynamic schedule adjustments with instant conflict resolution and automated resource allocation.",
      color: "bg-blue-100 text-blue-600",
      delay: 0.4,
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "Enterprise-grade security with automated backups and 99.9% uptime guarantee for your data.",
      color: "bg-blue-100 text-blue-600",
      delay: 0.5,
    },
    {
      icon: Target,
      title: "Goal-Oriented Planning",
      description: "Set academic objectives and let our AI optimize schedules to achieve maximum learning outcomes.",
      color: "bg-blue-100 text-blue-600",
      delay: 0.6,
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-card">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="p-2 bg-primary rounded-xl">
                <GraduationCap className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">SCHEDULEA</h1>
              </div>
            </motion.div>
            <div className="hidden md:flex items-center space-x-8">
              <motion.a
                href="#features"
                className="text-muted-foreground hover:text-foreground transition-colors"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                Features
              </motion.a>
              <motion.a
                href="#benefits"
                className="text-muted-foreground hover:text-foreground transition-colors"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                Benefits
              </motion.a>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="space-y-4">
                <motion.div
                  className="inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium bg-border text-foreground"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, duration: 0.5, type: "spring" }}
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Revolutionary Timetable Management</span>
                </motion.div>
                <motion.h1
                  className="text-4xl md:text-6xl font-bold text-balance leading-tight"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  Transform Your University
                  <span className="text-primary"> Scheduling</span>
                </motion.h1>
                <motion.p
                  className="text-xl text-muted-foreground text-balance leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                >
                  Streamline academic scheduling with AI-powered optimization, real-time collaboration, and intelligent
                  resource management for modern universities.
                </motion.p>
              </div>

              <motion.div
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                <Link href="/dashboard">
                  <AnimatedButton
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold group"
                    pulse
                  >
                    Get Started
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </AnimatedButton>
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            >
              <motion.div
                className="relative"
                animate={{
                  y: [0, -20, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              >
                <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl p-8 backdrop-blur-sm border border-border/50">
                  <div className="space-y-4">
                    <motion.div
                      className="flex items-center justify-between p-4 bg-background/80 rounded-xl border border-border"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8, duration: 0.5 }}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-primary rounded-full"></div>
                        <span className="font-medium">CS101 - Data Structures</span>
                      </div>
                      <span className="text-sm text-muted-foreground">Room A-101</span>
                    </motion.div>
                    <motion.div
                      className="flex items-center justify-between p-4 bg-background/80 rounded-xl border border-border"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.9, duration: 0.5 }}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-secondary rounded-full"></div>
                        <span className="font-medium">MATH201 - Calculus II</span>
                      </div>
                      <span className="text-sm text-muted-foreground">Room B-205</span>
                    </motion.div>
                    <motion.div
                      className="flex items-center justify-between p-4 bg-background/80 rounded-xl border border-border"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1, duration: 0.5 }}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 bg-accent rounded-full"></div>
                        <span className="font-medium">PHY301 - Quantum Physics</span>
                      </div>
                      <span className="text-sm text-muted-foreground">Lab C-102</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center space-y-4 mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Powerful Features for Modern Universities
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
              Everything you need to manage complex academic schedules with ease and efficiency
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <AnimatedCard
                  key={feature.title}
                  delay={feature.delay}
                  className="group border-2 hover:border-primary/20"
                >
                  <CardHeader className="space-y-4">
                    <motion.div
                      className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Icon className="h-6 w-6 text-current" />
                    </motion.div>
                    <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-relaxed">{feature.description}</CardDescription>
                  </CardContent>
                </AnimatedCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">Why Choose Academic Route Master?</h2>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Join hundreds of universities that have transformed their scheduling processes
                </p>
              </div>

              <div className="space-y-6">
                <motion.div
                  className="flex items-start space-x-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
                >
                  <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <CheckCircle className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground">Reduce Scheduling Time by 80%</h3>
                    <p className="text-muted-foreground">
                      Automated optimization eliminates manual scheduling conflicts and reduces administrative overhead.
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  className="flex items-start space-x-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
                >
                  <div className="flex-shrink-0 w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                    <CheckCircle className="h-5 w-5 text-secondary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground">Maximize Resource Utilization</h3>
                    <p className="text-muted-foreground">
                      Intelligent algorithms ensure optimal use of classrooms, labs, and faculty time.
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  className="flex items-start space-x-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
                >
                  <div className="flex-shrink-0 w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                    <CheckCircle className="h-5 w-5 text-accent-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground">Improve Student Satisfaction</h3>
                    <p className="text-muted-foreground">
                      Better schedules mean fewer conflicts and more convenient class timings for students.
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-3xl p-8 border border-border">
                <div className="space-y-6">
                  <motion.div
                    className="flex items-center justify-between p-4 bg-background rounded-xl border border-border"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center space-x-3">
                      <Clock className="h-5 w-5 text-primary" />
                      <span className="font-medium">Schedule Optimization</span>
                    </div>
                    <div className="text-sm font-semibold text-primary">95% Complete</div>
                  </motion.div>

                  <div className="grid grid-cols-2 gap-4">
                    <motion.div
                      className="p-4 bg-background rounded-xl border border-border text-center"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="text-2xl font-bold text-primary">247</div>
                      <div className="text-sm text-muted-foreground">Courses Scheduled</div>
                    </motion.div>
                    <motion.div
                      className="p-4 bg-background rounded-xl border border-border text-center"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="text-2xl font-bold text-secondary">89</div>
                      <div className="text-sm text-muted-foreground">Rooms Allocated</div>
                    </motion.div>
                  </div>

                  <motion.div
                    className="p-4 bg-background rounded-xl border border-border"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Conflict Resolution</span>
                      <span className="text-sm text-muted-foreground">0 conflicts</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <motion.div
                        className="bg-primary h-2 rounded-full"
                        initial={{ width: "0%" }}
                        whileInView={{ width: "100%" }}
                        viewport={{ once: true, amount: 0.8 }}
                        transition={{ duration: 3, ease: "easeInOut" }}
                      />
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/50 border-t border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary rounded-xl">
                  <GraduationCap className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">SCHEDULEA</h3>
                </div>
              </div>
              <p className="text-muted-foreground">
                Revolutionizing university scheduling with intelligent automation and seamless collaboration.
              </p>
            </motion.div>

            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h4 className="font-semibold text-foreground">Product</h4>
              <div className="space-y-2">
                <a href="#features" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Features
                </a>
                <a href="#benefits" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Benefits
                </a>
              </div>
            </motion.div>

            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h4 className="font-semibold text-foreground">Get Started</h4>
              <div className="space-y-2">
                <Link href="/dashboard" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Dashboard
                </Link>
                <a href="#features" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Learn More
                </a>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="border-t border-border mt-8 pt-8 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <p className="text-muted-foreground"></p>
          </motion.div>
        </div>
      </footer>
    </div>
  )
}
