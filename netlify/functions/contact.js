import { Resend } from "resend";

// Initialize Resend with the API key stored in environment variables
const resend = new Resend(process.env.RESEND_API_KEY);

// Netlify calls this handler function when the endpoint receives a request
export const handler = async (ev) => {
  // Only allow POST requests
  if (ev.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  // ev.body is a JSON string parse it to get a JS object
  const body = JSON.parse(ev.body);
  const name = body.name;
  const email = body.email;
  const message = body.message;

  // Return an error if a field is missing
  if (!name || !email || !message) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "Champs manquants." }),
    };
  }

  // Validate email format before sending to Resend, without this, Resend silently fails (returns 200 but sends nothing
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; //email in valid format
  if (!emailRegex.test(email)) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "Email invalide." }),
    };
  }

  // Escape HTML special characters to prevent code injection via the message field
  // e.g. <script> becomes &lt;script&gt; — displayed as text, not executed
  const sanitize = (str) => {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  };

  const safeName = sanitize(name);
  // Also convert line breaks to <br> so they render correctly in the email
  const safeMessage = sanitize(message).replace(/\n/g, "<br>");

  try {
    // Send the email via Resend
    await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: "evacaruanac@gmail.com",
      subject: `[Portfolio] Message de ${safeName}`,
      html: `
        <h2>Nouveau message depuis ton portfolio</h2>
        <p><strong>Nom :</strong> ${safeName}</p>
        <p><strong>Email :</strong> ${email}</p>
        <p><strong>Message :</strong></p>
        <p>${safeMessage}</p>
      `,
      // replyTo allows replying directly to the sender from the email client
      replyTo: email,
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true }),
    };
  } catch (err) {
    console.error(err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Erreur lors de l'envoi." }),
    };
  }
};
