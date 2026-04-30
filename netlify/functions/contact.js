import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  const { name, email, message } = JSON.parse(event.body);

  if (!name || !email || !message) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "Champs manquants" }),
    };
  }

  // Vérifie que l'email a un format valide (ex: nom@domaine.com)
  // Sans ça, Resend rejette la requête silencieusement
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "Email invalide" }),
    };
  }

  // Remplace les caractères HTML spéciaux par leur version inoffensive
  // Empêche quelqu'un d'injecter du code malveillant via le champ message
  // Ex : <script> devient &lt;script&gt; — affiché comme texte, pas exécuté
  function sanitize(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  const safeName = sanitize(name);
  const safeMessage = sanitize(message).replace(/\n/g, "<br>");

  try {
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
      replyTo: email,
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true }),
    };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Erreur lors de l'envoi" }),
    };
  }
};
