let recs = [];

if (s >= 8) {
  recs = [
    {
      title: "C Programming",
      why: "Your strong problem-solving indicates you can handle low-level logic.",
      learn: ["Pointers", "Memory", "Structures"]
    },
    {
      title: "C++ Programming",
      why: "High aptitude suits object-oriented and performance-oriented languages.",
      learn: ["OOP", "STL", "Data Structures"]
    },
    {
      title: "Java Developer",
      why: "Excellent for strong logical thinkers and backend careers.",
      learn: ["OOP", "Java Basics", "Spring Intro"]
    },
  ];
} 
else if (s >= 4) {
  recs = [
    {
      title: "HTML Developer",
      why: "You have good potential in structured web development.",
      learn: ["HTML5", "Semantic Tags"]
    },
    {
      title: "CSS / UI Styling",
      why: "Creative + logical balance works well in front-end styling.",
      learn: ["Flexbox", "Grid", "Animations"]
    },
    {
      title: "JavaScript Basics",
      why: "This is the next step after HTML/CSS and fits your skill level.",
      learn: ["Basics", "DOM", "Functions"]
    },
  ];
} 
else {
  recs = [
    {
      title: "HTML Basics",
      why: "The easiest entry point into tech.",
      learn: ["Tags", "Images", "Links"]
    },
    {
      title: "CSS Basics",
      why: "Good for beginners to learn styling fundamentals.",
      learn: ["Colors", "Fonts", "Layouts"]
    }
  ];
}
