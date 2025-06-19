import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { 
  Users,
  Star,
  MessageCircle,
  Video,
  Calendar,
  Clock,
  Heart,
  Award,
  TrendingUp,
  BookOpen,
  Target,
  CheckCircle,
  User,
  Search
} from "lucide-react";

export default function FashionMentorship() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const mentors = [
    {
      id: 1,
      name: "Isabella Rodriguez",
      title: "Senior Fashion Stylist",
      company: "Conde Nast",
      expertise: ["Editorial Styling", "Celebrity Fashion", "Color Theory"],
      experience: "12 years",
      rating: 4.9,
      reviews: 247,
      sessions: 1834,
      price: 150,
      availability: "Available",
      image: "/api/placeholder/150/150",
      bio: "Former Vogue stylist with extensive experience in high-fashion editorial work and celebrity styling for red carpet events.",
      specializations: ["Luxury Fashion", "Editorial", "Red Carpet"],
      languages: ["English", "Spanish", "French"],
      responseTime: "< 2 hours",
      completionRate: 98,
      achievements: ["Vogue Contributor", "Fashion Week Stylist", "Celebrity Stylist"]
    },
    {
      id: 2,
      name: "Marcus Chen",
      title: "Fashion Business Consultant",
      company: "LVMH",
      expertise: ["Fashion Business", "Brand Strategy", "Sustainable Fashion"],
      experience: "8 years",
      rating: 4.8,
      reviews: 189,
      sessions: 956,
      price: 120,
      availability: "Available",
      image: "/api/placeholder/150/150",
      bio: "Strategic consultant helping fashion entrepreneurs build sustainable brands with deep luxury market knowledge.",
      specializations: ["Business Strategy", "Sustainability", "Brand Development"],
      languages: ["English", "Mandarin"],
      responseTime: "< 4 hours",
      completionRate: 95,
      achievements: ["LVMH Alumni", "Sustainable Fashion Award", "TEDx Speaker"]
    },
    {
      id: 3,
      name: "Sofia Andersson",
      title: "Personal Stylist & Image Consultant",
      company: "Independent",
      expertise: ["Personal Styling", "Wardrobe Building", "Body Confidence"],
      experience: "6 years",
      rating: 4.9,
      reviews: 312,
      sessions: 2156,
      price: 80,
      availability: "Busy",
      image: "/api/placeholder/150/150",
      bio: "Helping everyday people discover their personal style and build confidence through strategic wardrobe choices.",
      specializations: ["Personal Style", "Confidence Building", "Budget Styling"],
      languages: ["English", "Swedish", "German"],
      responseTime: "< 6 hours",
      completionRate: 99,
      achievements: ["Top Rated Mentor", "Style Transformation Expert", "Published Author"]
    },
    {
      id: 4,
      name: "David Kim",
      title: "Fashion Designer & Pattern Maker",
      company: "Independent Studio",
      expertise: ["Fashion Design", "Pattern Making", "Technical Design"],
      experience: "10 years",
      rating: 4.7,
      reviews: 156,
      sessions: 678,
      price: 100,
      availability: "Available",
      image: "/api/placeholder/150/150",
      bio: "Freelance designer with experience at major fashion houses, specializing in technical design and pattern development.",
      specializations: ["Design Process", "Technical Skills", "Pattern Making"],
      languages: ["English", "Korean"],
      responseTime: "< 3 hours",
      completionRate: 92,
      achievements: ["Parsons Graduate", "Fashion Week Designer", "Industry Expert"]
    }
  ];

  const mentorshipPrograms = [
    {
      id: 1,
      title: "Personal Style Foundation",
      duration: "4 weeks",
      sessions: 8,
      price: 299,
      level: "Beginner",
      description: "Discover your personal style and build a wardrobe that works for your lifestyle",
      includes: [
        "Style assessment quiz",
        "Body type analysis", 
        "Color palette consultation",
        "Wardrobe audit",
        "Shopping guidance",
        "Outfit planning"
      ],
      mentor: "Sofia Andersson",
      students: 847,
      rating: 4.8
    },
    {
      id: 2,
      title: "Fashion Business Accelerator",
      duration: "12 weeks",
      sessions: 24,
      price: 1299,
      level: "Advanced",
      description: "Launch and scale your fashion business with expert guidance",
      includes: [
        "Business plan development",
        "Brand strategy workshop",
        "Financial planning",
        "Marketing strategies",
        "Industry connections",
        "Investor pitch prep"
      ],
      mentor: "Marcus Chen",
      students: 156,
      rating: 4.9
    },
    {
      id: 3,
      title: "Editorial Styling Masterclass",
      duration: "8 weeks",
      sessions: 16,
      price: 799,
      level: "Intermediate",
      description: "Learn professional styling techniques used in fashion editorial",
      includes: [
        "Mood board creation",
        "Trend forecasting",
        "Shoot planning",
        "Styling techniques",
        "Industry networking",
        "Portfolio development"
      ],
      mentor: "Isabella Rodriguez",
      students: 234,
      rating: 4.9
    }
  ];

  const categories = [
    { id: "all", name: "All Mentors", count: mentors.length },
    { id: "styling", name: "Personal Styling", count: 12 },
    { id: "business", name: "Fashion Business", count: 8 },
    { id: "design", name: "Fashion Design", count: 15 },
    { id: "editorial", name: "Editorial & Media", count: 6 },
    { id: "sustainable", name: "Sustainable Fashion", count: 9 }
  ];

  const successStories = [
    {
      student: "Emma Thompson",
      mentor: "Sofia Andersson",
      achievement: "Transformed personal style and gained confidence",
      before: "Struggled with finding clothes that fit my body type",
      after: "Now confidently dressing for my shape and loving my style",
      duration: "6 weeks",
      image: "/api/placeholder/80/80"
    },
    {
      student: "Alex Rivera",
      mentor: "Marcus Chen", 
      achievement: "Launched sustainable fashion startup",
      before: "Had an idea but no business knowledge",
      after: "Successfully raised $500K seed funding for eco-fashion brand",
      duration: "4 months",
      image: "/api/placeholder/80/80"
    }
  ];

  const filteredMentors = mentors.filter(mentor => {
    const matchesCategory = selectedCategory === "all" || 
      mentor.specializations.some(spec => 
        spec.toLowerCase().includes(selectedCategory)
      );
    const matchesSearch = mentor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mentor.expertise.some(exp => exp.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Fashion Mentorship</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Connect with experienced fashion professionals for personalized guidance, career advice, and skill development in the fashion industry.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search mentors by name or expertise..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category.id)}
                  className="whitespace-nowrap"
                >
                  {category.name} ({category.count})
                </Button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Success Stories Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2" />
                  Success Stories
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {successStories.map((story, index) => (
                  <div key={index} className="border-b pb-4 last:border-b-0">
                    <div className="flex items-center space-x-3 mb-2">
                      <img
                        src={story.image}
                        alt={story.student}
                        className="w-10 h-10 rounded-full"
                      />
                      <div>
                        <div className="font-medium text-sm">{story.student}</div>
                        <div className="text-xs text-gray-600">with {story.mentor}</div>
                      </div>
                    </div>
                    <h4 className="font-medium text-sm mb-2">{story.achievement}</h4>
                    <p className="text-xs text-gray-600 mb-1">
                      <strong>Before:</strong> {story.before}
                    </p>
                    <p className="text-xs text-gray-600">
                      <strong>After:</strong> {story.after}
                    </p>
                    <div className="mt-2">
                      <Badge variant="outline" className="text-xs">
                        {story.duration}
                      </Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Programs Overview */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Popular Programs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {mentorshipPrograms.slice(0, 2).map((program) => (
                  <div key={program.id} className="border rounded-lg p-3">
                    <h4 className="font-medium text-sm mb-1">{program.title}</h4>
                    <div className="flex items-center justify-between text-xs text-gray-600 mb-2">
                      <span>{program.duration}</span>
                      <span>${program.price}</span>
                    </div>
                    <div className="flex items-center text-xs">
                      <Star className="h-3 w-3 text-yellow-500 mr-1" />
                      {program.rating} • {program.students} students
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="mentors" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="mentors">Find Mentors</TabsTrigger>
                <TabsTrigger value="programs">Programs</TabsTrigger>
                <TabsTrigger value="sessions">My Sessions</TabsTrigger>
              </TabsList>

              <TabsContent value="mentors" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredMentors.map((mentor) => (
                    <Card key={mentor.id} className="overflow-hidden">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4 mb-4">
                          <img
                            src={mentor.image}
                            alt={mentor.name}
                            className="w-16 h-16 rounded-full"
                          />
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg mb-1">{mentor.name}</h3>
                            <p className="text-sm text-gray-600 mb-1">{mentor.title}</p>
                            <p className="text-sm text-gray-500">{mentor.company}</p>
                            <div className="flex items-center mt-2">
                              <div className="flex items-center mr-4">
                                <Star className="h-4 w-4 text-yellow-500 mr-1" />
                                <span className="text-sm font-medium">{mentor.rating}</span>
                                <span className="text-sm text-gray-500 ml-1">({mentor.reviews})</span>
                              </div>
                              <Badge 
                                className={mentor.availability === 'Available' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}
                              >
                                {mentor.availability}
                              </Badge>
                            </div>
                          </div>
                        </div>

                        <p className="text-sm text-gray-600 mb-4">{mentor.bio}</p>

                        <div className="space-y-3 mb-4">
                          <div>
                            <h4 className="font-medium text-sm mb-2">Expertise</h4>
                            <div className="flex flex-wrap gap-1">
                              {mentor.expertise.map((skill, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {skill}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-gray-600">Experience:</span>
                              <span className="font-medium ml-2">{mentor.experience}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">Sessions:</span>
                              <span className="font-medium ml-2">{mentor.sessions}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">Response:</span>
                              <span className="font-medium ml-2">{mentor.responseTime}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">Rate:</span>
                              <span className="font-medium ml-2">${mentor.price}/hour</span>
                            </div>
                          </div>
                        </div>

                        <div className="mb-4">
                          <h4 className="font-medium text-sm mb-2">Achievements</h4>
                          <div className="flex flex-wrap gap-1">
                            {mentor.achievements.map((achievement, index) => (
                              <Badge key={index} className="bg-purple-100 text-purple-700 text-xs">
                                {achievement}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="flex space-x-2">
                          <Button className="flex-1">
                            <MessageCircle className="h-4 w-4 mr-2" />
                            Message
                          </Button>
                          <Button variant="outline" className="flex-1">
                            <Video className="h-4 w-4 mr-2" />
                            Book Session
                          </Button>
                          <Button variant="outline" size="sm">
                            <Heart className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="programs" className="space-y-6">
                <div className="grid grid-cols-1 gap-6">
                  {mentorshipPrograms.map((program) => (
                    <Card key={program.id}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-semibold mb-2">{program.title}</h3>
                            <p className="text-gray-600 mb-3">{program.description}</p>
                            <div className="flex items-center space-x-4 text-sm">
                              <div className="flex items-center">
                                <Clock className="h-4 w-4 mr-1 text-gray-500" />
                                {program.duration}
                              </div>
                              <div className="flex items-center">
                                <Users className="h-4 w-4 mr-1 text-gray-500" />
                                {program.sessions} sessions
                              </div>
                              <div className="flex items-center">
                                <Star className="h-4 w-4 mr-1 text-yellow-500" />
                                {program.rating} ({program.students} students)
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-green-600">${program.price}</div>
                            <Badge className="mt-1">{program.level}</Badge>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                          <div>
                            <h4 className="font-medium mb-3">What's Included:</h4>
                            <ul className="space-y-1">
                              {program.includes.map((item, index) => (
                                <li key={index} className="text-sm flex items-start">
                                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-medium mb-3">Your Mentor:</h4>
                            <div className="flex items-center space-x-3">
                              <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                                <User className="h-6 w-6 text-gray-600" />
                              </div>
                              <div>
                                <div className="font-medium">{program.mentor}</div>
                                <div className="text-sm text-gray-600">Lead Instructor</div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex space-x-3">
                          <Button className="flex-1">
                            <BookOpen className="h-4 w-4 mr-2" />
                            Enroll Now
                          </Button>
                          <Button variant="outline">
                            Learn More
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="sessions" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Upcoming Sessions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                            <User className="h-6 w-6 text-gray-600" />
                          </div>
                          <div>
                            <h4 className="font-medium">Style Consultation with Sofia Andersson</h4>
                            <p className="text-sm text-gray-600">Personal Styling Session</p>
                            <div className="flex items-center text-sm text-gray-500 mt-1">
                              <Calendar className="h-4 w-4 mr-1" />
                              Tomorrow, 2:00 PM
                              <Clock className="h-4 w-4 ml-3 mr-1" />
                              60 minutes
                            </div>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">Reschedule</Button>
                          <Button size="sm">
                            <Video className="h-4 w-4 mr-2" />
                            Join
                          </Button>
                        </div>
                      </div>
                      
                      <div className="text-center py-8 text-gray-500">
                        <Users className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                        <p>No more upcoming sessions</p>
                        <Button className="mt-4">Book New Session</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}