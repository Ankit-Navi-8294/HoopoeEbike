package com.example.demo;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

@Controller
public class ContactController {

    @Autowired
    private ContactRepository contactRepo;

    @Autowired
    private JavaMailSender mailSender;

    @PostMapping("/contact")
    public String handleContactForm(@RequestParam String name,
                                    @RequestParam String email,
                                    @RequestParam String subject,
                                    @RequestParam String message,
                                    RedirectAttributes redirectAttributes) {
        // Save to MongoDB
        Contact contact = new Contact(name, email, subject, message);
        contactRepo.save(contact);

        // Send email to admin
        try {
            MimeMessage mail = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(mail, true);

            helper.setTo("ankitgit8294@gmail.com"); // your admin email
            helper.setSubject("New Contact Form Submission");
            helper.setText(
                "<h3>New Inquiry Received</h3>" +
                "<p><strong>Name:</strong> " + name + "</p>" +
                "<p><strong>Email:</strong> " + email + "</p>" +
                "<p><strong>Subject:</strong> " + subject + "</p>" +
                "<p><strong>Message:</strong><br>" + message + "</p>",
                true
            );

            mailSender.send(mail);
            redirectAttributes.addFlashAttribute("message", "Your message has been sent successfully!");
        } catch (MessagingException e) {
            e.printStackTrace(); // log error
            redirectAttributes.addFlashAttribute("error", "Message saved, but failed to send email.");
        }

        return "redirect:/#contact";
    }
}
