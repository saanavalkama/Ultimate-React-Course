const accordionData = [
  {
    title: "What is React?",
    description: "React is a popular JavaScript library developed by Facebook for building user interfaces. It allows developers to create large web applications that can update and render efficiently in response to data changes. The main concept behind React is the use of components, which are reusable pieces of UI that can manage their own state."
  },
  {
    title: "What are React Hooks?",
    description: "React Hooks are functions that let you use state and other React features without writing a class. Introduced in React 16.8, hooks like useState and useEffect allow for more functional and concise components, making code easier to read, test, and maintain."
  },
  {
    title: "What is JSX?",
    description: "JSX stands for JavaScript XML. It is a syntax extension for JavaScript that looks similar to HTML and is used with React to describe what the UI should look like. JSX makes it easier to write and visualize the component structure, but it gets compiled to regular JavaScript by tools like Babel before execution."
  },
  {
    title: "How does React handle state?",
    description: "In React, state refers to a built-in object used to contain data or information about the component. State can change over time, and whenever it does, the component re-renders. React provides useState and useReducer hooks for managing state in functional components, enabling dynamic and interactive UIs."
  },
  {
    title: "What is the Virtual DOM?",
    description: "The Virtual DOM is a lightweight JavaScript representation of the actual DOM. When changes are made to the UI, React updates the Virtual DOM first, compares it to the previous version using a process called 'diffing', and then efficiently updates only the parts of the real DOM that actually changed. This approach improves performance and responsiveness."
  }
];

export default accordionData;
