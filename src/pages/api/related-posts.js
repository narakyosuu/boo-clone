export default function handler(req, res) {
  res.status(200).json({
    data: [
      {
        id: 1,
        content: "If you could change your name, would you and to what?",
        date: "12/29/2025",
        likes: 342,
        comments: 3185,
      },
      {
        id: 2,
        content: "What's the best way to spend a rainy day?",
        date: "11/4/2025",
        likes: 430,
        comments: 3963,
      },
      {
        id: 3,
        content: "Do you prefer the journey or the destination",
        date: "12/27/2025",
        likes: 416,
        comments: 3496,
      },
      {
        id: 4,
        content: "If money wasn't an issue, what would you do with your time?",
        date: "12/25/2025",
        likes: 376,
        comments: 3507,
      },
      {
        id: 5,
        content: "What's your signature dish when cooking for others?",
        date: "12/26/2025",
        likes: 332,
        comments: 3411,
      },
      {
        id: 6,
        content: "What's your comfort show or movie that you rewatch?",
        date: "12/22/2025",
        likes: 447,
        comments: 4357,
      },
      {
        id: 7,
        content: "What's the best piece of advice you've ever ignored?",
        date: "12/24/2025",
        likes: 265,
        comments: 2326,
      },
      {
        id: 8,
        content:
          "If you could have dinner with three people dead or alive, who?",
        date: "12/21/2025",
        likes: 322,
        comments: 2657,
      },
      {
        id: 9,
        content: "Do you have any hidden talents nobody knows about?",
        date: "12/23/2025",
        likes: 317,
        comments: 2863,
      },
      {
        id: 10,
        content: "Do you prefer sunrise or sunset, and why?",
        date: "12/15/2025",
        likes: 426,
        comments: 3783,
      },
      {
        id: 11,
        content: "Do you believe in luck or do you make your own?",
        date: "12/19/2025",
        likes: 573,
        comments: 3372,
      },
    ],
  });
}
