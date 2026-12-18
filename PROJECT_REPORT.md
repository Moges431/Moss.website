# PERSONAL PORTFOLIO WEBSITE — PROJECT REPORT

**Student:** Mogessie Fentaw  
**Program:** Information Systems, Third Year  
**Institution:** Wollo University, Kombolcha Institute of Technology  
**Course:** Internet Programming I (INSY3061)  
**Project type:** Individual Assignment  

## 1. Introduction
This project is a personal portfolio website designed to present the student's background, areas of interest, technical skills, education, project work, and contact interface. It applies the core web technologies covered in Internet Programming I.

## 2. Objectives
- Build a structured personal website using HTML5.
- Apply CSS3 and Bootstrap to create a responsive and consistent interface.
- Use JavaScript to provide useful client-side interactions.
- Present academic background, skills, and project experience in one place.
- Maintain project documentation and source code in GitHub.

## 3. Scope
The website contains six main sections: Home, About Me, Skills, Projects, Education, and Contact. It is a front-end portfolio. A server-side contact service, database, and user authentication are outside the current scope.

## 4. Requirements
### Functional requirements
- Visitors can navigate to each main section using the navigation menu.
- Visitors can view the student's introduction, profile, skills, education, and project descriptions.
- Visitors can filter project cards by category.
- Visitors can switch between dark and light themes.
- Visitors can enter contact details and receive browser-side validation feedback.

### Non-functional requirements
- The layout should adapt to common mobile, tablet, and desktop screen sizes.
- Content should use semantic HTML and meaningful image alternative text.
- Navigation and form controls should have accessible labels.
- Files should be organized and named clearly.

## 5. Website Structure
- **Home:** name, student identity, introduction, and calls to action.
- **About Me:** biography and current academic information.
- **Skills:** technical and soft skills being developed.
- **Projects:** three entries, with the portfolio identified as the current web project and two entries clearly labelled as concepts/practice ideas.
- **Education:** Wollo University and Information Systems, Third Year.
- **Contact:** GitHub profile link and a validated demonstration form.

## 6. Technologies Used
- **HTML5:** semantic elements and form controls.
- **CSS3:** custom design, spacing, typography, responsive media queries, and theme variables.
- **JavaScript:** theme switching, project filtering, form validation, and dynamic footer year.
- **Bootstrap 5.3.3:** responsive grid, navbar collapse, and utility/component styling. Bootstrap is loaded from a CDN.

## 7. Implementation Details
The source code is separated into `index.html`, `css/style.css`, and `js/script.js`. The profile image is stored in the `image` directory. Bootstrap is included through its official CDN stylesheet and JavaScript bundle. The custom JavaScript adds three interactions: theme switching, project filtering, and contact form validation.

## 8. Testing Plan and Results
The following checks should be performed in a browser before final submission:
1. Open `index.html` and confirm that all sections appear.
2. Use each navigation link and verify that it reaches the correct section.
3. Resize the browser to mobile, tablet, and desktop widths and inspect the layout.
4. Toggle the theme and confirm the page appearance changes.
5. Filter projects and confirm that the displayed cards match the selected category.
6. Submit the contact form empty, with an invalid email, and with valid sample data; verify the validation messages.
7. Confirm that the profile image loads and that the GitHub link opens the profile.

**Testing status:** The test plan is provided; complete the checks in your own browser and record the actual results/screenshots before submission. The contact form is a front-end demonstration and does not deliver messages.

## 9. Challenges and Solutions
A key implementation concern was keeping file paths consistent across folders. The HTML references the stylesheet, JavaScript, and profile image using their correct relative paths. Another concern was providing interactions without a server; the form therefore gives clear client-side validation feedback and states that message delivery is not connected.

## 10. Future Improvements
- Connect the contact form to a secure backend or approved form service.
- Add verified project screenshots and links to completed projects.
- Add a CV only after preparing an accurate, up-to-date version.
- Expand the portfolio with verified achievements and certificates.

## 11. Conclusion
The portfolio demonstrates the use of HTML5, CSS3, JavaScript, and Bootstrap to create a responsive personal website. It includes the required assignment sections and interactive features. The student should test the website, add genuine project evidence, and be prepared to explain the source code during the final demonstration.

## 12. References
- INSY3061 Individual and Group Assignment Instructions, Wollo University, October 31, 2026.
- Bootstrap documentation: https://getbootstrap.com/docs/5.3/
- MDN Web Docs: https://developer.mozilla.org/
- GitHub: https://github.com/

## GitHub Repository
https://github.com/Moges431/mogessie-personal-portfolio
