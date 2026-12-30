"use client";
import { useState } from "react";
import Social from "./Social";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const [result, setResult] = useState("");

  const onSubmit = (event) => {
    event.preventDefault();
    setResult("Sending...");

    emailjs
      .sendForm(
        "Portfolio", // ✅ Service ID
        "template_2vc44jl", // ✅ Template ID
        event.target,
        "uBnGnmsJKcO_eZhxH",
      )
      .then(
        () => {
          setResult("Message sent successfully!");
          event.target.reset();
        },
        (error) => {
          console.error("EmailJS Error:", error);
          setResult("Failed to send message. Please try again.");
        },
      );
  };

  return (
    <section id="contact" className="wrap block">
      <h2>Get in touch</h2>
      <p>
        Have a Java, Angular or cloud engineering role in mind? Tell me about
        your team and the problem you’re solving.
      </p>
      <Social />
      <a href="mailto:kuldeepyadav32.work@gmail.com">
        kuldeepyadav32.work@gmail.com ↗
      </a>
      <form onSubmit={onSubmit} className="max-w-2xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-auto gap-4 sm:gap-6 mt-10 mb-8">
          <input
            type="text"
            name="from_name"
            aria-label="name"
            placeholder="Your name"
            required
            className="flex-1 px-3 py-2 text-sm sm:text-base focus:ring-1 outline-none border border-gray-300 rounded-md bg-white dark:bg-darkHover/30 dark:border-white/30 dark:text-white"
          />

          <input
            type="email"
            name="from_email"
            aria-label="email"
            placeholder="Your email"
            required
            className="flex-1 px-3 py-2 text-sm sm:text-base focus:ring-1 outline-none border border-gray-300 rounded-md bg-white dark:bg-darkHover/30 dark:border-white/30 dark:text-white"
          />
        </div>

        <textarea
          rows="6"
          name="message"
          aria-label="message"
          placeholder="Your message"
          required
          className="w-full px-4 py-2 text-sm sm:text-base focus:ring-1 outline-none border border-gray-300 rounded-md bg-white mb-6 dark:bg-darkHover/30 dark:border-white/30 dark:text-white"
        ></textarea>

        <button
          disabled={result === "Sending..."}
          type="submit"
          className="py-2 px-6 sm:px-8 w-max flex items-center gap-2 text-sm sm:text-base bg-black/80 text-white rounded-full mx-auto hover:bg-black duration-500"
        >
          Send message ↗
        </button>

        <p role="status" className="mt-4 text-center text-sm sm:text-base">
          {result}
        </p>
      </form>
    </section>
  );
}
