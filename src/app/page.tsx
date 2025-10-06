import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  BookOpen,
  Heart,
  Stethoscope,
  Shield,
  Lock,
  CheckCircle,
  Star,
  ArrowRight,
  Upload,
  Brain,
  UserCheck,
  GraduationCap,
  Activity,
  FileText,
  Users,
  Zap,
} from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-white py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight text-balance">
                Your All-in-One AI Medical Ecosystem
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Empowering students, patients, and doctors through AI-driven learning, diagnosis, and care.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
                  <GraduationCap className="mr-2 h-5 w-5" />
                  Start Learning
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-blue-600 text-blue-600 hover:bg-blue-50 bg-transparent"
                >
                  <Heart className="mr-2 h-5 w-5" />
                  Check My Health
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-emerald-600 text-emerald-600 hover:bg-emerald-50 bg-transparent"
                >
                  <Stethoscope className="mr-2 h-5 w-5" />
                  Consult Doctor
                </Button>
              </div>
            </div>
            <div className="relative h-96 lg:h-[500px] flex items-center justify-center">
              <div className="text-center text-gray-400 border-2 border-dashed border-gray-300 rounded-lg p-8 w-full h-full flex items-center justify-center">
                <div>
                  <Brain className="h-24 w-24 mx-auto mb-4 text-blue-500" />
                  <p className="text-sm">
                    Image: AI brain glowing with medical icons (book, stethoscope, DNA helix) orbiting around it with
                    animated 3D wave/molecule background effect
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Overview - 3 Cards */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-t-4 border-t-blue-600 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <GraduationCap className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-2xl">For Students</CardTitle>
                <CardDescription className="text-base">
                  Learn with AI-guided textbooks, NEET-PG prep, and personalized tutoring
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-t-4 border-t-emerald-500 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="h-16 w-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                  <Heart className="h-8 w-8 text-emerald-500" />
                </div>
                <CardTitle className="text-2xl">For Public</CardTitle>
                <CardDescription className="text-base">
                  Understand reports & symptoms with MediHelp.AI powered by verified data
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-t-4 border-t-blue-800 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="h-16 w-16 bg-blue-900/10 rounded-full flex items-center justify-center mb-4">
                  <Stethoscope className="h-8 w-8 text-blue-800" />
                </div>
                <CardTitle className="text-2xl">For Doctors</CardTitle>
                <CardDescription className="text-base">
                  Diagnose faster with AI health summaries and treatment recommendations
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Academic AI Section */}
      <section className="py-20 bg-gradient-to-r from-white to-blue-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-900 text-balance">AI-Powered Learning for Future Doctors</h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-emerald-500 flex-shrink-0 mt-1" />
                  <span className="text-lg text-gray-700">Based on standard medical books</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-emerald-500 flex-shrink-0 mt-1" />
                  <span className="text-lg text-gray-700">Concept visualizer & Q&A</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-emerald-500 flex-shrink-0 mt-1" />
                  <span className="text-lg text-gray-700">NEET PG preparation & analytics</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-emerald-500 flex-shrink-0 mt-1" />
                  <span className="text-lg text-gray-700">Personalized tutor feedback</span>
                </li>
              </ul>
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Explore Academic AI
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
            <div className="relative h-96 flex items-center justify-center">
              <div className="text-center text-gray-400 border-2 border-dashed border-gray-300 rounded-lg p-8 w-full h-full flex items-center justify-center">
                <div>
                  <BookOpen className="h-20 w-20 mx-auto mb-4 text-blue-500" />
                  <p className="text-sm">
                    Image: Student on tablet viewing 3D organ diagram with AI overlay. Animation: book → brain → AI icon
                    → concept bubble
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MediHelp.AI Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 flex items-center justify-center order-2 lg:order-1">
              <div className="text-center text-gray-400 border-2 border-dashed border-gray-300 rounded-lg p-8 w-full h-full flex items-center justify-center">
                <div>
                  <FileText className="h-20 w-20 mx-auto mb-4 text-emerald-500" />
                  <p className="text-sm">
                    Image: Mobile screen mockup showing blood test summary being explained by AI assistant with
                    heartbeat/DNA strand pattern background
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-6 order-1 lg:order-2">
              <h2 className="text-4xl font-bold text-gray-900 text-balance">
                Understand Your Health Reports Instantly
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Upload your lab reports and get clear explanations powered by verified medical data. No more confusion
                about medical jargon.
              </p>
              <Button size="lg" className="bg-emerald-500 hover:bg-emerald-600">
                Try MediHelp.AI
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Doctor Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Consult Verified Doctors Anytime</h2>
            <p className="text-xl text-gray-600">AI + Human expertise for faster and informed care</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Dr. Sarah Johnson", specialty: "Cardiologist", image: "👩‍⚕️" },
              { name: "Dr. Michael Chen", specialty: "Neurologist", image: "👨‍⚕️" },
              { name: "Dr. Priya Sharma", specialty: "Pediatrician", image: "👩‍⚕️" },
              { name: "Dr. James Wilson", specialty: "Orthopedic", image: "👨‍⚕️" },
            ].map((doctor, idx) => (
              <Card key={idx} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="text-center text-gray-400 border-2 border-dashed border-gray-200 rounded-lg p-6 mb-4">
                    <div className="text-6xl mb-2">{doctor.image}</div>
                    <p className="text-xs">Doctor photo</p>
                  </div>
                  <CardTitle className="text-center">{doctor.name}</CardTitle>
                  <CardDescription className="text-center">{doctor.specialty}</CardDescription>
                  <div className="flex justify-center mt-2">
                    <Badge className="bg-emerald-500">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Verified
                    </Badge>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* MBBS Student Consultation */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Learn by Guiding, Guide by Learning</h2>
            <p className="text-xl text-gray-600">AI validates every student suggestion</p>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center">
              <div className="h-20 w-20 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                <Users className="h-10 w-10 text-blue-600" />
              </div>
              <p className="font-semibold">User</p>
            </div>
            <ArrowRight className="h-8 w-8 text-gray-400 rotate-90 md:rotate-0" />
            <div className="flex flex-col items-center">
              <div className="h-20 w-20 bg-emerald-100 rounded-full flex items-center justify-center mb-3">
                <GraduationCap className="h-10 w-10 text-emerald-600" />
              </div>
              <p className="font-semibold">Student + AI</p>
            </div>
            <ArrowRight className="h-8 w-8 text-gray-400 rotate-90 md:rotate-0" />
            <div className="flex flex-col items-center">
              <div className="h-20 w-20 bg-blue-800/10 rounded-full flex items-center justify-center mb-3">
                <Stethoscope className="h-10 w-10 text-blue-800" />
              </div>
              <p className="font-semibold">Doctor</p>
            </div>
            <ArrowRight className="h-8 w-8 text-gray-400 rotate-90 md:rotate-0" />
            <div className="flex flex-col items-center">
              <div className="h-20 w-20 bg-green-100 rounded-full flex items-center justify-center mb-3">
                <CheckCircle className="h-10 w-10 text-green-600" />
              </div>
              <p className="font-semibold">Final Review</p>
            </div>
          </div>
          <div className="mt-12 text-center text-gray-400 border-2 border-dashed border-gray-300 rounded-lg p-8 max-w-2xl mx-auto">
            <Activity className="h-16 w-16 mx-auto mb-4 text-blue-500" />
            <p className="text-sm">Image: Student on video call with AI floating assistant icon</p>
          </div>
        </div>
      </section>

      {/* AI Diagnostic Dashboard */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Smarter Diagnosis with AI</h2>
            <div className="space-y-2 text-lg">
              <p className="flex items-center justify-center gap-2">
                <CheckCircle className="h-5 w-5" />
                Symptom & report analysis
              </p>
              <p className="flex items-center justify-center gap-2">
                <CheckCircle className="h-5 w-5" />
                Possible diagnosis with reasoning
              </p>
              <p className="flex items-center justify-center gap-2">
                <CheckCircle className="h-5 w-5" />
                Recommended tests and treatment options
              </p>
            </div>
          </div>
          <div className="text-center text-blue-200 border-2 border-dashed border-blue-400 rounded-lg p-12 max-w-4xl mx-auto">
            <Brain className="h-24 w-24 mx-auto mb-4" />
            <p className="text-sm">
              Image: Dashboard with patient case summary + AI suggestion bubble. Animation: data points connecting →
              forming diagnosis
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">How It Works</h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center text-center">
              <div className="h-24 w-24 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Upload className="h-12 w-12 text-blue-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Upload Report</h3>
              <p className="text-gray-600">Upload report or describe symptoms</p>
            </div>
            <ArrowRight className="h-8 w-8 text-gray-400 rotate-90 md:rotate-0" />
            <div className="flex flex-col items-center text-center">
              <div className="h-24 w-24 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                <Brain className="h-12 w-12 text-emerald-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">AI Analysis</h3>
              <p className="text-gray-600">AI analyzes data instantly</p>
            </div>
            <ArrowRight className="h-8 w-8 text-gray-400 rotate-90 md:rotate-0" />
            <div className="flex flex-col items-center text-center">
              <div className="h-24 w-24 bg-blue-800/10 rounded-full flex items-center justify-center mb-4">
                <UserCheck className="h-12 w-12 text-blue-800" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Get Insights</h3>
              <p className="text-gray-600">Get insights or connect with doctor</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Security */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Your Trust, Our Priority</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center text-center">
              <div className="h-20 w-20 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="font-semibold text-xl mb-2">Verified Medical Data</h3>
              <p className="text-gray-600">All information backed by trusted medical sources</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="h-20 w-20 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                <Lock className="h-10 w-10 text-emerald-600" />
              </div>
              <h3 className="font-semibold text-xl mb-2">Encrypted & Private</h3>
              <p className="text-gray-600">Your data is secure with end-to-end encryption</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="h-20 w-20 bg-blue-800/10 rounded-full flex items-center justify-center mb-4">
                <Shield className="h-10 w-10 text-blue-800" />
              </div>
              <h3 className="font-semibold text-xl mb-2">HIPAA & NMC Compliant</h3>
              <p className="text-gray-600">Following all healthcare guidelines</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">What Our Users Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "This platform transformed how I study. The AI explanations are incredibly clear!",
                name: "Rahul Kumar",
                role: "MBBS Student",
                rating: 5,
              },
              {
                quote: "Finally understood my blood test results without googling for hours. Amazing!",
                name: "Anjali Mehta",
                role: "Patient",
                rating: 5,
              },
              {
                quote: "The AI diagnostic support saves me hours. It's like having a research assistant.",
                name: "Dr. Amit Patel",
                role: "Cardiologist",
                rating: 5,
              },
            ].map((testimonial, idx) => (
              <Card key={idx}>
                <CardHeader>
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <CardDescription className="text-base text-gray-700 italic mb-4">
                    &quot;{testimonial.quote}&quot;
                  </CardDescription>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Live Demo */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Try AI Demo Now</h2>
            <p className="text-xl text-gray-600 mb-8">Ask our AI about any medical concept or report (Demo Mode)</p>
            <div className="text-center text-gray-400 border-2 border-dashed border-gray-300 rounded-lg p-12 bg-white">
              <Zap className="h-20 w-20 mx-auto mb-4 text-blue-500" />
              <p className="text-sm mb-6">Image: AI chatbot UI floating over medical dashboard background</p>
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Try AI Demo
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">Choose Your Plan</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="bg-white text-gray-900">
              <CardHeader>
                <CardTitle className="text-2xl">Free</CardTitle>
                <CardDescription className="text-3xl font-bold text-gray-900 mt-4">₹0</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>Basic AI Q&A</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>5 report analyses/month</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>Community access</span>
                  </li>
                </ul>
                <Button className="w-full bg-transparent" variant="outline">
                  Get Started
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white text-gray-900 border-4 border-emerald-500 relative">
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500">Popular</Badge>
              <CardHeader>
                <CardTitle className="text-2xl">Student Pro</CardTitle>
                <CardDescription className="text-3xl font-bold text-gray-900 mt-4">₹499/mo</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>Unlimited AI learning</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>NEET PG prep & analytics</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>Concept visualizer</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>Personalized feedback</span>
                  </li>
                </ul>
                <Button className="w-full bg-emerald-500 hover:bg-emerald-600">Get Started</Button>
              </CardContent>
            </Card>

            <Card className="bg-white text-gray-900">
              <CardHeader>
                <CardTitle className="text-2xl">Doctor Premium</CardTitle>
                <CardDescription className="text-3xl font-bold text-gray-900 mt-4">₹1,999/mo</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>AI diagnostic support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>Unlimited patient reports</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>Treatment recommendations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>Priority support</span>
                  </li>
                </ul>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">Get Started</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            In Collaboration With Trusted Medical Institutions
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="text-center text-gray-400 border-2 border-dashed border-gray-200 rounded-lg p-6">
                <p className="text-sm">Partner Logo {i}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community & Blog */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Join the AI Medical Community</h2>
          <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="space-y-6">
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>Latest: How AI is Transforming Medical Education</CardTitle>
                  <CardDescription>
                    Discover how artificial intelligence is revolutionizing the way medical students learn...
                  </CardDescription>
                  <Button variant="link" className="p-0 h-auto text-blue-600">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardHeader>
              </Card>
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>Understanding Your Blood Test Results</CardTitle>
                  <CardDescription>
                    A comprehensive guide to interpreting common blood test parameters...
                  </CardDescription>
                  <Button variant="link" className="p-0 h-auto text-blue-600">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardHeader>
              </Card>
            </div>
            <div className="text-center text-gray-400 border-2 border-dashed border-gray-300 rounded-lg p-12 flex items-center justify-center">
              <div>
                <Users className="h-20 w-20 mx-auto mb-4 text-blue-500" />
                <p className="text-sm">
                  Image: Community photo with students, doctors, and AI team members collaborating
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-950 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">About Us</h3>
              <p className="text-blue-200 text-sm leading-relaxed">
                Empowering healthcare through AI-driven innovation for students, patients, and doctors.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">For Users</h3>
              <ul className="space-y-2 text-blue-200 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Students
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Patients
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Doctors
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Policies</h3>
              <ul className="space-y-2 text-blue-200 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    HIPAA Compliance
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Contact</h3>
              <ul className="space-y-2 text-blue-200 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Support
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Partnerships
                  </a>
                </li>
                <li className="flex gap-3 mt-4">
                  <a href="#" className="hover:text-white transition-colors">
                    Twitter
                  </a>
                  <a href="#" className="hover:text-white transition-colors">
                    LinkedIn
                  </a>
                  <a href="#" className="hover:text-white transition-colors">
                    Facebook
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-blue-800 pt-8 text-center text-blue-200 text-sm">
            <p>© 2025 AI Medical Ecosystem | Built for Smarter Healthcare</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

