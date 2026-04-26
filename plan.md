## Updated Plan: Profile Image & Functional Contact Form

**1. Update Hero Image:**
   - Modify `src/components/Hero.tsx` to use the local profile image asset.
   - Asset: `public/profile.png`

**2. Implement Functional Contact Form:**
   - Install `emailjs-com` dependency.
   - Update `src/components/Contact.tsx` to:
     - Use `emailjs` for sending emails.
     - Add loading state for the submit button.
     - Implement proper error handling and success notifications using `sonner`.
     - Use environment variables for EmailJS Service ID, Template ID, and Public Key (with placeholders).

**3. Verification:**
   - Ensure the image loads correctly.
   - Validate that the form submission triggers the email sending logic.
