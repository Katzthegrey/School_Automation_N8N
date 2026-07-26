# Student Feedback Collection System

I built this full-stack feedback collection application using React and n8n workflow automation as my front-end development and automation assignment. Students submit feedback through my responsive web form, and my n8n workflow automatically validates the data, stores it in Firebase Firestore, evaluates the rating, and sends customized email notifications based on whether the feedback is positive, fair, or needs attention.

---

## Tech Stack I Used

| Layer | Technology |
|-------|------------|
| Frontend | React, CSS3, Fetch API |
| Automation | n8n Cloud |
| Database | Firebase Firestore |
| Notifications | Gmail SMTP |
| Icons | Font Awesome 6 |
| UI Feedback | React Toastify |
| Font | Inter (Google Fonts) |

---

## Dependencies I Used

| Package | Purpose |
|---------|---------|
| react | UI framework for building my component hierarchy |
| react-dom | DOM rendering for my React components |
| react-toastify | Toast notification system for user feedback |
| @fortawesome/fontawesome-svg-core | Core Font Awesome icon library |
| @fortawesome/free-solid-svg-icons | Solid style icon set for my form icons |
| @fortawesome/free-regular-svg-icons | Regular style icon set for my star outlines |
| @fortawesome/react-fontawesome | React component wrapper for Font Awesome |

I loaded Font Awesome 6 and the Inter font from Google Fonts via CDN links in my index.html file.

I did not need any backend dependencies in my React project. My n8n workflow handles all backend processing using built-in nodes for webhook handling, JavaScript validation, HTTP requests to the Firebase REST API, conditional logic with switch routing, and SMTP email sending.

---

## My Architecture

My application follows a simple component hierarchy. The FeedbackForm component owns all my form state and passes necessary props down to my reusable child components. I chose not to use Context API or Redux because my form data is self-contained and does not need to be shared across the application.

My data flow is unidirectional. My React form collects user input, validates it client-side, and sends it to my n8n webhook via the Fetch API. My n8n workflow handles all backend processing including server-side validation, database storage, conditional logic based on the rating, and email notifications.

The only components that receive props are my reusable FormInput and StarRating components. My Header, Footer, and AlertMessage components are either static or receive minimal configuration props. This keeps my component tree clean and my state management simple.

---

## How I Set This Up

### What You Need

- Node.js version 16 or higher
- npm package manager
- A Firebase project with Firestore database enabled
- An n8n instance (I used n8n Cloud)
- A Gmail account with 2-factor authentication enabled for sending emails

### My Frontend Setup

I created my React application and installed my dependencies with npm install. I created a .env file in my project root with my n8n webhook URL. The variable is named REACT_APP_N8N_WEBHOOK_URL and points to my n8n Cloud instance. My application runs on http://localhost:3000 when I start the development server with npm start.

### My n8n Workflow Setup

I accessed my n8n Cloud instance and created a new workflow. My workflow contains six connected nodes that process each feedback submission from start to finish. I configured my Webhook node as a POST endpoint at the path /feedback. I enabled CORS by setting Allowed Origins to accept requests from my development server. This was critical because browsers block cross-origin requests by default.

My validation node is a Function node containing JavaScript that checks all required fields, validates email format, ensures the rating is between 1 and 5, and verifies the feedback message meets minimum length requirements. It also converts the rating to a Number type and generates a unique feedback ID.

My Firestore node uses an HTTP Request configured to call the Firebase REST API. It creates a new document in my feedback collection with all student data, the rating, a status field, and timestamps.

My Switch node evaluates the rating and routes the workflow to one of three paths based on whether the rating is 1-2, 3, or 4-5.

My three SMTP nodes handle email notifications for each rating category. They all use Gmail SMTP with an App Password for authentication.

My Respond node sends a JSON success response back to my React application. All three rating paths converge to this single response node.

After configuring all nodes, I published my workflow to make it live. The workflow must be published for CORS settings and the production webhook URL to work correctly.

### My Firebase Setup

I created a Firebase project called SchoolReviewAutomation. I enabled Firestore Database in test mode for development. My n8n HTTP Request node uses my Firebase project ID in the REST API URL to create documents in a collection named feedback.

### My Gmail SMTP Setup

I enabled 2-factor authentication on my Gmail account and generated an App Password specifically for n8n. I selected Mail as the application type and named the device n8n. My SMTP nodes use smtp.gmail.com as the host with port 587 for TLS connections. The username is my full Gmail address and the password is the 16-character App Password.

---

## Features I Built

### For Students (My Frontend)

**Interactive Star Rating** - I built a star rating component that shows five interactive stars. When students hover over stars, they highlight with a gold color and display descriptive labels. Rating 1 shows Poor, rating 2 shows Fair, rating 3 shows Good, rating 4 shows Very Good, and rating 5 shows Excellent. An emoji also appears next to the stars reflecting the selected rating.

**Form Validation** - I validate all fields as students fill out the form. Required fields show a red asterisk. If a student leaves a field empty or enters invalid data, an error message appears below that field with a red exclamation icon. I validate the name is at least 2 characters, the email matches a standard format, a course is selected from the dropdown, a rating is chosen, and the feedback message is at least 10 characters.

**localStorage Persistence** - I save form data to localStorage every time a field changes. If a student partially fills out the form and accidentally refreshes the page or closes their browser, their data is restored when they return. The data is cleared when they successfully submit feedback or click the reset button.

**Toast Notifications** - I display success and error messages using React Toastify. A green toast appears in the top right corner when feedback submits successfully. A red toast appears if something goes wrong.

**Loading States** - My submit button changes to a disabled state with a spinning icon and the text changes to Submitting while the request is in progress. This prevents double submissions.

**Success Screen** - After successful submission, I show a success message with the student's name and an option to submit another feedback. This replaces the form until the student chooses to submit again.

**Responsive Design** - My form works on desktop and mobile devices. On smaller screens, my two-column grid collapses to a single column and my form elements resize appropriately.

### For My n8n Workflow (Automation)

**Server-Side Validation** - My Function node validates all incoming data as a safety net. It checks for missing required fields, validates the email format with regex, ensures the rating is between 1 and 5, and confirms the feedback message meets the minimum length. If validation fails, it throws an error that stops the workflow and returns an error to the frontend.

**Firebase Storage** - My HTTP Request node creates documents in Firestore using the REST API. Each document contains the student name, email, course name, rating as an integer, feedback message, a status field, a unique feedback ID, and timestamps. I map each field to the correct Firestore data type.

**Conditional Routing** - My Switch node evaluates the rating value and creates three execution paths. Ratings of 1 to 2 route to an urgent alert. Ratings equal to 3 route to a fair review notice. Ratings of 4 to 5 route to a celebration message.

**Email Notifications** - I send three different email templates based on the rating category. Low ratings trigger an urgent red-themed email with a header stating Action Required. Fair ratings trigger a yellow-themed email suggesting course review. High ratings trigger a green-themed email recognizing excellent work. Each email includes the student name, course name, rating with star representation, the complete feedback message, and the feedback ID.

**Response Handling** - My Respond node sends a JSON response back to the React application confirming the feedback was processed. This triggers the success toast notification on the frontend.

---

## My n8n Workflow Design

### Node 1: Feedback Webhook

This is my entry point for the entire automation. I configured it as a POST endpoint listening on the path /feedback. My production URL is https://kxtz23.app.n8n.cloud/webhook/feedback.

I set Allowed Origins on this node to accept requests from my React development server at localhost:3000. Without this setting, the browser blocks requests between different origins. I learned that this CORS configuration must be on the Webhook node itself, not on the Respond node, because the browser sends a preflight OPTIONS request before the workflow executes.

### Node 2: Validate Data

My Function node performs server-side validation. I check that all five required fields are present and not empty. I validate the email matches a standard format using a regex pattern. I ensure the rating is a number between 1 and 5. I confirm the feedback message is at least 10 characters.

I also transform the data in this node. I convert the rating from a string to a Number type using Number(). I generate a unique feedback ID from the current timestamp. I set a status field to needs_attention for ratings of 1-2, fair for ratings of 3, and positive for ratings of 4-5. I add submittedAt and processedAt timestamps.

### Node 3: Store in Firestore

My HTTP Request node communicates with the Firebase Firestore REST API. I configured a POST request to the documents endpoint containing my Firebase project ID and the feedback collection name.

The request body maps each field to the correct Firestore data type. String fields use stringValue. The rating field uses integerValue. Timestamp fields use timestampValue. This ensures the data is stored with the correct types in Firestore.

### Node 4: Switch Node for Rating

My Switch node evaluates the rating value from the validated data. The first condition checks if the rating is less than or equal to 2 for low ratings. The second condition checks if the rating equals 3 for fair ratings. The third condition checks if the rating is greater than or equal to 4 for high ratings.

Each condition routes to a different email notification node with content appropriate for that severity level. Using a Switch node instead of nested IF nodes keeps my workflow clean and easy to understand.

### Node 5: Email Notifications

I configured three separate SMTP nodes for the three rating categories. All three use the same Gmail SMTP configuration with the host smtp.gmail.com and port 587 for TLS connections.

My low rating email has a subject line with an urgent indicator and the course name. The HTML body uses red styling with a header that says Action Required and a message that the student needs immediate follow-up.

My fair rating email has a subject line indicating a fair rating was received. The HTML body uses yellow styling with a header that says Consider Reviewing and a message suggesting the course could benefit from improvements.

My high rating email has a subject line celebrating the great feedback. The HTML body uses green styling with a header that says Excellent Work and a message recognizing the instructor.

Each email includes the student name, course name, numerical rating with star representation, the complete feedback message, and the feedback ID for reference.

### Node 6: Respond to Webhook

My final node sends a JSON response back to my React application. All three rating paths from the Switch node converge to this single Respond node.

The response includes a success flag set to true, a thank you message that includes the student name, the feedback ID, and the rating status. This triggers my success toast notification on the frontend.

---

## My Firebase Document Structure

Each feedback submission creates a document in my feedback collection with the following structure:

| Field | Type | Description |
|-------|------|-------------|
| studentName | string | The full name of the student |
| email | string | The student's email address in lowercase |
| courseName | string | The selected course from my dropdown |
| rating | integer | A number between 1 and 5 |
| feedbackMessage | string | The complete feedback text |
| status | string | needs_attention, fair, or positive |
| feedbackId | string | A unique identifier starting with FB- |
| submittedAt | timestamp | When the student submitted the form |
| processedAt | timestamp | When n8n processed the submission |

---

## Challenges I Encountered and How I Solved Them

### CORS Configuration

The most significant challenge was resolving Cross-Origin Resource Sharing errors between my local React development server running on localhost:3000 and my n8n Cloud instance. The browser blocked API requests because they originated from different origins.

My initial approach was to add CORS headers to the Respond node in my n8n workflow. This failed because the browser sends a preflight OPTIONS request before the actual POST request. This preflight happens at the webhook level, before the workflow executes, so the Respond node never processes it.

I learned that the correct solution is to configure Allowed Origins directly on the Webhook node in n8n. This tells n8n to handle the CORS preflight at the webhook level, returning the appropriate headers before the workflow runs. I also discovered that the workflow must be published for CORS settings to take effect. While editing, the workflow handles requests differently than in production.

### Data Type Handling

My Switch node conditions were failing because the rating value arrived as a string from the webhook, but my conditions were comparing against numbers. JavaScript string-to-number comparisons do not behave as expected.

I solved this by explicitly converting the rating to a Number type in my Validate function node using Number(). I also added a validation check using isNaN() to ensure the conversion produced a valid number. This ensured my Switch node conditions evaluated correctly.

### SMTP Connectivity

During email configuration, I encountered network connectivity errors when using Gmail SMTP on port 587 with TLS. The error indicated the network was unreachable.

After testing different configurations, I found that switching to port 465 with SSL resolved the connection issue for my n8n Cloud environment. I also verified my App Password was entered correctly without any spaces or extra characters.

### Workflow Publication Awareness

A recurring issue during development was forgetting to publish my workflow after making configuration changes. I would test nodes individually within the n8n editor and see them working correctly, but then the workflow would not trigger when called from my React application.

The reason was that manual node testing uses the editor execution context, which works regardless of publication status. However, the production webhook URL only functions when the workflow is published. I developed the habit of checking the publish status immediately after any configuration change.

### Node Data References

Learning the correct syntax for referencing data from previous nodes took experimentation. My email nodes needed to access data from my Validate node, not from the immediately preceding nodes. I learned to use the expression syntax with the node name in quotes, like $('Validate').item.json.studentName, to reference data from specific nodes in my workflow.

---

## What I Learned About Workflow Automation

Building this project taught me that n8n provides a powerful visual approach to automation that eliminates the need to write backend code. I can connect multiple services like webhooks, databases, and email providers through a single workflow using a drag-and-drop interface.

I learned the importance of understanding data flow between nodes. Each node transforms the data and passes it to the next node. Knowing how to reference data from specific nodes using expressions is essential for building complex workflows.

I discovered that testing nodes individually is crucial for debugging. By examining the input and output data of each node, I can quickly identify where problems occur. The execution history in n8n shows exactly what happened during each workflow run.

I also learned that CORS handling in automation platforms requires understanding how web browsers make requests. The preflight OPTIONS request happens before the workflow executes, so CORS configuration must be at the webhook level, not within the workflow logic.

The project demonstrated how frontend development and workflow automation complement each other. My React application handles the user interface and client-side validation, while n8n handles server-side processing, database storage, and notifications. This separation of concerns makes both parts simpler and more maintainable.

---

## Future Improvements

If I continue developing this project, I would add a dashboard to visualize feedback trends with charts showing average ratings per course and submission volumes over time.

I would implement user authentication so only authorized personnel can view feedback data, with role-based access where instructors see only their course feedback and administrators see everything.

I would add file upload capability allowing students to attach screenshots or documents to their feedback for richer context.

I would create automated weekly summary reports that compile all feedback received during the week and email them to administrators on a schedule.

I would implement rate limiting on my webhook to prevent spam or abuse of the feedback system.

I would add end-to-end testing to ensure the entire submission flow works correctly across different browsers and devices.
