// This file reads the text configuration and provides it to the app

export const textConfig = {
  greeting: {
    name: "Helluuu Dheeeruuuu",
    message: "A Gift For You"
  },

  letter: {
    title: "Read My Letter",
    subtitle: "Click to see your special letter",
    recipient: "To my Monkey",
    paragraphs: [
      "Hello B, I am sorry for forgetting today. This is just a small effort from my side for you on Boyfriend's day. Hope you'll like it.",

      "Thank you for being my best friend. I’m so lucky to have you by my side, and I just want you to know how deeply you’re loved and appreciated today and always. "
    ],
    signature: "Yours mote,\n Jessi"
  },

  gallery: {
    title: "Some Special Moments",
    subtitle: "Swipe to see more ✨",
    photos: [
      { src: "./images/pic1.jpg", caption: "Our first picture together. 💕" },
      { src: "./images/pic2.jpg", caption: "Jaipur Diaries 😊" },
      { src: "./images/pic3.jpg", caption: "First Garbaa together ✨" }
    ],
    scrollIndicators: 3, // number of dots
    dividerIcon: "📷"
  },

  game: {
    title: "Play a Game!",
    subtitle: "Catch some hearts to unlock a special message",
    completionMessage: "You've completed the game! ✨ But you can play again if you want!",
    winMessage: "You caught my heart! Just like how you've captured my real heart forever..."
  },

  ui: {
    envelopeHint: "Click to open",
    envelopePreview: "💌 A letter for you..."
  },


};
