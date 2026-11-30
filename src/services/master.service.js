export const formatDateTime = (dateValue) => {
  const dateObj = new Date(dateValue);

  const formattedDate = dateObj.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const formattedTime = dateObj.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return { formattedDate, formattedTime };
};


// const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

const ACCESS_KEY = "acd9f1b7-42ae-44f3-9236-6866f3b33549"; // Replace with your actual access key

export const whatsappMsgFreeLance = (data) => {
  return `
NEW PROJECT ENQUIRY
━━━━━━━━━━━━━━━━━━

CLIENT DETAILS
Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone || "Not provided"}

PROJECT DETAILS
Service: ${data.service || "Not specified"}

Requirement:
${data.message}

━━━━━━━━━━━━━━━━━━
Please contact the client for further discussion.

Thank You,
${data.name}

SP Tech Website
https://santosh-pal.netlify.app
  `.trim();
};

export const sendContactEmail = async (data) => {
  console.log("Sending contact email with data:", data, ACCESS_KEY);
  const response = await fetch(
    "https://api.web3forms.com/submit",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({
        access_key: ACCESS_KEY,
        subject: `New Project Enquiry - ${data.name}`,
        from_name: "SP Tech Website",
        name: data.name,
        email: data.email,
        phone: data.phone || "Not provided",
        service: data.service || "Not specified",
        message: data.message,
        replyto: data.email,
        botcheck: ""
      })
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Email sending failed");
  }

  return result;
};


export const whatsappMsg = (data) => {
  const { formattedDate, formattedTime } = formatDateTime(data.date);
  return `
    Hii,
    My name is ${data.name} .
    Mobile Number is: ${data.phone}).
    I would like to inquire about the  ${data.destination ? `visit ${data.destination}` : "travel with you"}.
    Travel Date: ${formattedDate}  
    Preferred Time: ${formattedTime}
    message: ${data.message || "No additional message provided."}

    Please share the itinerary, pricing, and availability.
    Looking forward to your response.

    Thank You,  
    ${data.name}`;
};


export const whatsappMsgFreeLanceold = (data) => {
  return `
    Hi,
     I would like to discuss a project with you.
     Client Details:
     Name: ${data.name}
     Email: ${data.email}
     Phone: ${data.phone}
     Service Required:${data.service}
     Project Requirement:${data.message}

    Please let me know your availability for a discussion.

    Thank You,
    ${data.name}
    `;
};
