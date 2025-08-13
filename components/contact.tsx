"use client";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Zap,
  Brain,
  Cog,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ContactInfo, CompanyInfo } from "@/lib/config";

interface ContactProps {
  contactInfo: ContactInfo;
  companyInfo: CompanyInfo;
}

export default function Contact({ contactInfo, companyInfo }: ContactProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 text-gray-900 tracking-tight">
            Get in Touch
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto font-light">
            Ready to transform your business with cutting-edge technology? Let's
            discuss how we can help.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto"
        >
          {/* Contact Information */}
          <motion.div variants={itemVariants}>
            <Card className="h-full bg-white border border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-gray-900">
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-gray-100 p-3 rounded-full border border-gray-200">
                    <Mail className="w-6 h-6 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Email</h3>
                    <p className="text-gray-600">{contactInfo.email}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-gray-100 p-3 rounded-full border border-gray-200">
                    <Phone className="w-6 h-6 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Phone</h3>
                    <p className="text-gray-600">{contactInfo.phone}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-gray-100 p-3 rounded-full border border-gray-200">
                    <MapPin className="w-6 h-6 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Location</h3>
                    <p className="text-gray-600">{contactInfo.location}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Arcnetic Information */}
          <motion.div variants={itemVariants}>
            <Card className="h-full bg-white border border-gray-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <Zap className="w-6 h-6 text-gray-600" />
                  {companyInfo.name}
                </CardTitle>
                <p className="text-gray-600">{companyInfo.description}</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-gray-700 leading-relaxed">
                  At Arcnetic, we specialize in building intelligent automation
                  solutions that revolutionize how businesses operate. Our
                  expertise in AI and backend development helps companies
                  streamline processes, reduce costs, and scale efficiently.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Brain className="w-5 h-5 text-gray-600 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        AI Automation
                      </h4>
                      <p className="text-sm text-gray-600">
                        Custom AI solutions that automate complex business
                        workflows
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Cog className="w-5 h-5 text-gray-600 mt-1" />
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        Backend Development
                      </h4>
                      <p className="text-sm text-gray-600">
                        Scalable, robust backend systems built for enterprise
                        needs
                      </p>
                    </div>
                  </div>
                </div>

                <Button
                  className="w-full bg-gray-900 hover:bg-gray-800 text-white transition-all duration-300 hover:scale-105"
                  onClick={() => window.open(companyInfo.url, "_blank")}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Visit {companyInfo.name}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
