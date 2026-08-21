import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    setStatus("Sending...");

    const form = event.target;
    const formData = new FormData(form);

    formData.append(
      "access_key",
      "2dca0ca8-78e9-424c-b8fd-3527d51b2c88"
    );

    formData.append(
      "subject",
      "New Portfolio Contact — Akash Ganguly"
    );

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (data.success) {
        setStatus("Message sent successfully ✓");
        form.reset();
      } else {
        setStatus(
          data.message || "Something went wrong. Please try again."
        );
      }
    } catch (error) {
      console.error(error);
      setStatus("Unable to send message. Please try again.");
    }
  };

  return (
    <section id="contact" className="relative py-28 md:py-36">

      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="border-t border-white/10 pt-16">

          <div className="flex items-center gap-4 mb-6">

            <span className="h-px w-12 bg-blue-400/70" />

            <span className="text-xs uppercase tracking-[0.22em] text-blue-300/70">
              Contact
            </span>

          </div>


          <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-14">

            {/* LEFT */}
            <div>

              <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.035em] text-white">
                Let's build something
                <span className="block text-gray-500">
                  meaningful.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-gray-400 leading-7">
                I am open to opportunities in civil engineering, BIM,
                structural engineering, construction, and infrastructure
                projects.
              </p>


              {/* Availability */}

              <div className="mt-10 flex items-center gap-3">

                <span className="relative flex h-2.5 w-2.5">

                  <span
                    className="
                      absolute
                      inline-flex
                      h-full
                      w-full
                      rounded-full
                      bg-emerald-400
                      opacity-40
                      animate-ping
                    "
                  />

                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />

                </span>

                <span className="text-xs uppercase tracking-[0.18em] text-gray-500">
                  Open to opportunities
                </span>

              </div>


              {/* Social Links */}

              <div className="flex flex-wrap gap-6 mt-10">

                <a
                  href="https://www.linkedin.com/in/akash-ganguly-0534882b9/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-500 hover:text-white transition"
                >
                  LinkedIn ↗
                </a>

                <a
                  href="https://github.com/gangulyAkash"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-500 hover:text-white transition"
                >
                  GitHub ↗
                </a>

              </div>

            </div>


            {/* RIGHT — CONTACT FORM */}

            <form
              onSubmit={handleSubmit}
              className="
                relative
                rounded-xl
                border
                border-white/10
                bg-[#090c0f]/75
                backdrop-blur-sm
                p-7
                overflow-hidden
              "
            >

              {/* CAD corner */}

              <div className="absolute top-0 left-0 w-16 h-px bg-blue-400/60" />

              <div className="absolute top-0 left-0 h-16 w-px bg-blue-400/60" />


              <div className="flex items-center justify-between mb-7">

                <span className="text-[9px] uppercase tracking-[0.22em] text-gray-600">
                  Send Message
                </span>

                <span className="text-[9px] font-mono text-gray-700">
                  CONTACT / 01
                </span>

              </div>


              {/* Name */}

              <div className="mb-5">

                <label className="block text-xs text-gray-500 mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Enter your name"
                  className="
                    w-full
                    bg-white/[0.03]
                    border
                    border-white/10
                    rounded-md
                    px-4
                    py-3
                    text-sm
                    text-white
                    placeholder:text-gray-700
                    outline-none
                    focus:border-blue-400/40
                    transition
                  "
                />

              </div>


              {/* Email */}

              <div className="mb-5">

                <label className="block text-xs text-gray-500 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  required
                  placeholder="you@example.com"
                  className="
                    w-full
                    bg-white/[0.03]
                    border
                    border-white/10
                    rounded-md
                    px-4
                    py-3
                    text-sm
                    text-white
                    placeholder:text-gray-700
                    outline-none
                    focus:border-blue-400/40
                    transition
                  "
                />

              </div>


              {/* Message */}

              <div className="mb-6">

                <label className="block text-xs text-gray-500 mb-2">
                  Message
                </label>

                <textarea
                  name="message"
                  required
                  rows="5"
                  placeholder="Tell me about the opportunity..."
                  className="
                    w-full
                    bg-white/[0.03]
                    border
                    border-white/10
                    rounded-md
                    px-4
                    py-3
                    text-sm
                    text-white
                    placeholder:text-gray-700
                    outline-none
                    resize-none
                    focus:border-blue-400/40
                    transition
                  "
                />

              </div>


              {/* Honeypot */}

              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                tabIndex="-1"
                autoComplete="off"
              />


              {/* Submit */}

              <button
                type="submit"
                disabled={status === "Sending..."}
                className="
                  w-full
                  bg-white
                  text-black
                  rounded-md
                  py-3
                  text-sm
                  font-medium
                  hover:bg-gray-200
                  disabled:opacity-50
                  transition
                "
              >
                {status === "Sending..."
                  ? "Sending..."
                  : "Send Message ↗"}
              </button>


              {/* Status */}

              {status && (
                <p
                  className={`
                    mt-4
                    text-xs
                    text-center
                    ${
                      status.includes("successfully")
                        ? "text-emerald-400"
                        : "text-gray-500"
                    }
                  `}
                >
                  {status}
                </p>
              )}

            </form>

          </div>


          {/* Bottom annotation */}

          <div className="mt-16 flex items-center justify-center gap-4">

            <span className="h-px w-16 bg-white/10" />

            <span className="text-[8px] uppercase tracking-[0.25em] text-gray-700">
              Available for Engineering Opportunities
            </span>

            <span className="h-px w-16 bg-white/10" />

          </div>

        </div>

      </div>

    </section>
  );
}