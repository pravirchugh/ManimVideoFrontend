import React, { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

const CATEGORIES = ["All", "Math", "Physics", "Chemistry", "CS"];

const TEMPLATES = [
  {
    id: "1",
    title: "Pythagorean Theorem",
    description: "Animated proof of the Pythagorean theorem with visual demonstrations",
    category: "Math",
    featured: true,
    thumbnail: "linear-gradient(135deg, #4285F4 0%, #0F9D58 100%)"
  },
  {
    id: "2",
    title: "Newton's Laws",
    description: "Interactive visualization of Newton's three laws of motion",
    category: "Physics",
    featured: true,
    thumbnail: "linear-gradient(135deg, #F4B400 0%, #DB4437 100%)"
  },
  {
    id: "3",
    title: "Molecular Bonding",
    description: "3D visualization of chemical bonds and molecular structures",
    category: "Chemistry",
    featured: false,
    thumbnail: "linear-gradient(135deg, #0F9D58 0%, #4285F4 100%)"
  },
  {
    id: "4",
    title: "Binary Search",
    description: "Step-by-step visualization of binary search algorithm",
    category: "CS",
    featured: false,
    thumbnail: "linear-gradient(135deg, #DB4437 0%, #F4B400 100%)"
  },
  {
    id: "5",
    title: "Fourier Transform",
    description: "Visual explanation of Fourier transforms and frequency analysis",
    category: "Math",
    featured: true,
    thumbnail: "linear-gradient(135deg, #4285F4 0%, #DB4437 100%)"
  },
  {
    id: "6",
    title: "Wave Interference",
    description: "Demonstration of constructive and destructive wave interference",
    category: "Physics",
    featured: false,
    thumbnail: "linear-gradient(135deg, #0F9D58 0%, #F4B400 100%)"
  },
];

export function Templates() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredTemplates = selectedCategory === "All"
    ? TEMPLATES
    : TEMPLATES.filter(t => t.category === selectedCategory);

  const featuredTemplates = TEMPLATES.filter(t => t.featured);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl text-foreground mb-2">Template Library</h1>
        <p className="text-muted-foreground">Start with a pre-built template to speed up your workflow</p>
      </div>

      {/* Featured */}
      <div className="mb-8">
        <h2 className="text-xl mb-4">Featured Templates</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredTemplates.map((template, index) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                <div
                  className="h-32"
                  style={{ background: template.thumbnail }}
                />
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-foreground">{template.title}</h3>
                    <Badge variant="secondary" className="text-xs">
                      {template.category}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    {template.description}
                  </p>
                  <Button
                    onClick={() => navigate("/chat/new?template=" + template.id)}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    Use Template
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="mb-6">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {CATEGORIES.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category ? "bg-primary text-primary-foreground" : ""}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* All Templates */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template, index) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div
                className="h-32"
                style={{ background: template.thumbnail }}
              />
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-foreground">{template.title}</h3>
                  <Badge variant="outline" className="text-xs">
                    {template.category}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  {template.description}
                </p>
                <Button
                  onClick={() => navigate("/chat/new?template=" + template.id)}
                  variant="outline"
                  className="w-full"
                >
                  Use Template
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}