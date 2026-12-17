import React from "react";
import { Card } from "../../ui/Card";
import Badge from "../../ui/Badge";

const videos = [
  {
    category: "Visual Support",
    title: "How to Assist a Visually Impaired Person",
    url: "https://www.youtube.com/watch?v=4d9o59kP-h4",
  },
  {
    category: "Hearing Support",
    title: "How to Communicate with Deaf and Hard-of-Hearing People",
    url: "https://www.youtube.com/watch?v=R8W4YwfqJYo",
  },
  {
    category: "Mobility Aid",
    title: "Wheelchair Assistance Basics",
    url: "https://www.youtube.com/watch?v=MPUj8zPzTto",
  },
  {
    category: "Neurodiversity",
    title: "Helping People with Autism: Tips for Volunteers",
    url: "https://www.youtube.com/watch?v=5fELjNzw9ak",
  },
  {
    category: "Speech Support",
    title: "How to Help Someone with a Speech Disability",
    url: "https://www.youtube.com/watch?v=pJNOaFD3gbk",
  },
];

const LearnPage = () => {
  return (
    <div className="sahayak-container max-w-4xl py-8 space-y-6">
      <div className="space-y-2">
        <Badge variant="accent">Volunteer Training</Badge>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-text">
          Learn to Help
        </h1>
        <p className="text-sm sm:text-base text-brand-muted">
          Practical guides on respectful, safe, and effective assistance for
          differently-abled community members.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {videos.map((video) => (
          <Card
            key={video.url}
            className="p-6 flex flex-col justify-between gap-4 hover:border-brand-primary transition-colors"
          >
            <div className="space-y-2">
              <Badge variant="info">{video.category}</Badge>
              <h2 className="text-lg font-bold text-brand-text">
                {video.title}
              </h2>
            </div>
            <a
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-sm font-semibold text-brand-primary hover:underline"
            >
              Watch on YouTube ↗
            </a>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default LearnPage;
