import { Controller, Post, Body } from '@nestjs/common';
import { IsString, IsEmail, MinLength } from 'class-validator';
import * as nodemailer from 'nodemailer';

class ContactDto {
  @IsString()
  @MinLength(2)
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(1)
  phone: string;

  @IsString()
  @MinLength(10)
  message: string;

  @IsString()
  car_ref: string;
}

@Controller('contact')
export class ContactController {
  private transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  @Post()
  async send(@Body() dto: ContactDto) {
    await this.transporter.sendMail({
      from: `"NextCar Cluj" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO,
      subject: `Cerere informații — ${dto.car_ref || 'General'}`,
      html: `
        <h3>Cerere nouă de pe nextcarcluj.ro</h3>
        <p><strong>Nume:</strong> ${dto.name}</p>
        <p><strong>Email:</strong> ${dto.email}</p>
        <p><strong>Telefon:</strong> ${dto.phone}</p>
        <p><strong>Mașina:</strong> ${dto.car_ref}</p>
        <p><strong>Mesaj:</strong><br>${dto.message}</p>
      `,
    });
    return { sent: true };
  }
}
