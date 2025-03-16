import { supabase } from '../../lib/supabase';
import nodemailer from "nodemailer" // Asegúrate de tener tu configuración de Supabase en este archivo.
import type { APIRoute } from 'astro';

const part1 = "re_bJkGNcSk";
const part2 = "_CCwuGhcDx6L2AqxNmvLvkSBR";
const key = part1 + part2;

export const POST: APIRoute = async ({ params, request }) => {
  if (request.headers.get('Content-Type') === 'application/json') {
    const body = await request.json();
    const { name, email, phone, people, date, hour, restaurant, allergy, code } = body;

    let allergyTxt;
    let from;
    let from2;
    let location;
    if (restaurant == "DAY"){
      from = "thecubeday@thecubeworld.net";
      location = "Carrer dels Castellers de Tarragona, 1, local 3, 43002 Tarragona"
    } else if (restaurant == 'FUSION'){
      from = "thecubefusion@thecubeworld.net";
      location = "43002 Tarragona"
    } else if (restaurant == 'DE LA FONT'){
      from = "thecubedelafont@thecubeworld.net";
      location = "Plaça de la Font, 31, 43003 Tarragona";
    }

    if (allergy == null){
      allergyTxt = "No hay alergias"
    } else {
      allergyTxt = allergy
    }

    console.log({ name, people, date, hour }); // Depuración

    const { data, error } = await supabase
      .from('reservation')
      .insert([
        {
          name: name,
          email: email,
          phone: phone,
          people: people,
          date: date,
          hour: hour,
          restaurant: restaurant,
          allergy: allergy,
          code: code
        }
      ])
      .select();
    let mailTransporter = nodemailer.createTransport({
      host: "smtp.resend.com",
      port: 587,
      secure: false,
      auth: {
        user: "resend",
        pass: key,
      },
      tls: {
        rejectUnauthorized: false
      }
    })

    mailTransporter.verify((error, success) => {
      if (error) {
        console.log(error)
      } else {
        console.log("All is ready")
      }
    })

    let mailDetails = ([
      {
        from: from,
        to: "thecubedayday@gmail.com",
        subject: `Tienes una nueva reserva de THECUBE${restaurant.toUpperCase()}`,
        html: `
        <html>
  <head>
    <style>
      body {
        font-family: Arial, sans-serif;
        background-color: #f4f4f4;
        padding: 20px;
      }
      .container {
        background-color: #ffffff;
        border-radius: 8px;
        padding: 20px;
        max-width: 600px;
        margin: 0 auto;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
      }
      h1 {
        color: #333;
        text-align: center;
      }
      .reservation-details {
        margin-top: 20px;
        font-size: 16px;
        color: #555;
      }
      .reservation-details p {
        margin: 8px 0;
      }
      .footer {
        text-align: center;
        font-size: 14px;
        color: #777;
        margin-top: 40px;
      }
      .footer a {
        color: #007BFF;
        text-decoration: none;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <h1>¡Nueva Reserva en THECUBE${restaurant.toUpperCase()}!</h1>
      <div class="reservation-details">
        <p><strong>Nombre del cliente:</strong> ${name}</p>
        <p><strong>Email del cliente:</strong> ${email}</p>
        <p><strong>Número de Teléfono del cliente:</strong> ${phone}</p>
        <p><strong>Fecha:</strong> ${date}</p>
        <p><strong>Hora:</strong> ${hour}</p>
        <p><strong>Número de personas:</strong> ${people}</p>
        <p><strong>Alergias:</strong> ${allergyTxt}</p>
        <p><strong>Restaurante:</strong> ${restaurant}</p>
      </div>
      <div class="footer">
        <p>Para más detalles, visita nuestro sitio web.</p>
        <p><a href="https://www.thecubeday.com" target="_blank">Visita THECUBE</a></p>
      </div>
    </div>
  </body>
</html>

        `
      },
      {
        from: "noreply@thecubeworld.net",
        to: email,
        subject: `Tu reserva en THE CUBE ${restaurant} està confirmada`,
        html: `
        <!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Confirmación de Reserva</title>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        body {
            font-family: 'Poppins', Arial, sans-serif;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            color: #333;
        }
        
        h1 {
            font-size: 24px;
            font-weight: 600;
            margin-bottom: 5px;
        }
        
        .date-header {
            font-size: 18px;
            color: #666;
            margin-bottom: 30px;
            font-weight: 400;
        }
        
        .info-container {
            border-top: 1px solid #eee;
            border-bottom: 1px solid #eee;
            padding: 30px 0;
        }
        
        .info-row {
            display: flex;
            margin-bottom: 25px;
        }
        
        .info-icon {
            width: 60px;
            vertical-align: top;
        }
        
        .info-icon img {
            width: 24px;
            height: 24px;
        }
        
        .info-content {
            display: inline-block;
            vertical-align: top;
        }
        
        .info-label {
            font-size: 14px;
            color: #666;
            margin-bottom: 3px;
            font-weight: 400;
        }
        
        .info-value {
            font-size: 16px;
            font-weight: 600;
        }
        
        .feedback {
            margin-top: 20px;
        }
        
        .feedback-text {
            display: inline-block;
            margin-right: 15px;
            color: #666;
            font-weight: 400;
        }
        
        .feedback-button {
            display: inline-block;
            margin-right: 10px;
        }
        
        .feedback-button img {
            width: 24px;
            height: 24px;
        }
        
        .cancel-link {
            display: block;
            margin-top: 30px;
            text-align: center;
        }
        
        .cancel-button {
            background-color: #ff4d4d;
            color: white;
            padding: 10px 20px;
            text-decoration: none;
            border-radius: 4px;
            font-weight: 500;
        }
    </style>
</head>
<body>
    <h1>Reserva en THE CUBE ${restaurant}</h1>
    <div class="date-header">${date}, ${hour}</div>
    
    <div class="info-container">
        <div class="info-row">
            <div class="info-icon">
                <img src="https://img.icons8.com/ios-filled/50/0066ff/clock--v1.png" alt="Hora">
            </div>
            <div class="info-content">
                <div class="info-label">Reserva</div>
                <div class="info-value">${date}, ${hour}</div>
            </div>
        </div>
        
        <div class="info-row">
            <div class="info-icon">
                <img src="https://img.icons8.com/ios-filled/50/0066ff/marker.png" alt="Ubicación">
            </div>
            <div class="info-content">
                <div class="info-label">Dirección</div>
                <div class="info-value">${location}</div>
                <div class="info-value">Tarragona</div>
            </div>
        </div>
        
        <div class="info-row">
            <div class="info-icon">
                <img src="https://img.icons8.com/ios-filled/50/0066ff/phone.png" alt="Teléfono">
            </div>
            <div class="info-content">
                <div class="info-label">Número de teléfono</div>
                <div class="info-value">${phone}</div>
            </div>
        </div>
        
        <div class="info-row">
            <div class="info-icon">
                <img src="https://thumb.ac-illust.com/68/68c13c4b5108ada9e71db678a4e70167_t.jpeg" alt="Personas" style="object-fit: cover;">
            </div>
            <div class="info-content">
                <div class="info-label">Número de personas</div>
                <div class="info-value">${people}</div>
            </div>
        </div>
        
        <div class="info-row">
            <div class="info-icon">
                <img src="https://img.icons8.com/ios-filled/50/0066ff/calendar.png" alt="Confirmación">
            </div>
            <div class="info-content">
                <div class="info-label">Número de confirmación</div>
                <div class="info-value">${code}</div>
            </div>
        </div>
        
        <div class="info-row">
            <div class="info-icon">
                <img src="https://img.icons8.com/ios-filled/50/0066ff/user.png" alt="Nombre">
            </div>
            <div class="info-content">
                <div class="info-label">A nombre de</div>
                <div class="info-value">${name}</div>
            </div>
        </div>
    </div>

    
    <div class="cancel-link">
        <a href="https://thecubeworld.net/cancel" class="cancel-button">Cancelar reserva</a>
    </div>
</body>
</html>
        `
      }
    ])

    let mailresult
    try {
      //   mailresult = await mailTransporter.sendMail(mailDetails)
      for (let i = 0; i < mailDetails.length; i++) {
        mailresult = await mailTransporter.sendMail(mailDetails[i])
      }
    } catch (error) {
      console.log('******* Error: ', error)
    }
    console.log('Message sent: %s', mailresult?.messageId)
    // return endpoint response
    return new Response(JSON.stringify(mailDetails), {
      status: 200,
    })

    if (error) {
      console.error('Error al insertar en la base de datos:', error);
      return new Response("Error al insertar en la base de datos", {
        status: 500,
      });
    }

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  return new Response("Bad Request", { status: 400 });
};
