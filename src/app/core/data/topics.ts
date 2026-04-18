export const TOPICS = [

  {
    level: 'basics',
    slug: 'interpolation',
    title: 'Interpolation',

    content: {

      definition: `
Interpolation is a data binding technique in Angular that allows you 
to display dynamic values from the component into the HTML template 
using double curly braces {{ }}.
      `,

      deepDefinition: `
Interpolation is a one-way data binding mechanism where data flows 
from the component (TypeScript) to the view (HTML). Angular evaluates 
the expression inside {{ }} and renders the result in the DOM.
      `,

      why: `
Interpolation is used to dynamically update the UI with data from 
the component without manually manipulating the DOM.
      `,

      advantages: [
        'Simple and readable syntax',
        'Automatic DOM updates when data changes',
        'Reduces manual DOM manipulation',
        'Improves performance with Angular change detection'
      ],

      where: [
        'Inside HTML text content',
        'Inside attribute values (limited)',
        'Displaying variables and expressions',
        'Showing API response data',
        'Rendering dynamic UI content'
      ],

      syntax: `{{ expression }}`,

      rules: [
        'Can only use expressions (not statements)',
        'Cannot use assignments (=)',
        'Cannot use loops (for, while)',
        'Can use operators like +, -, *, /',
        'Safe navigation operator (?) can be used'
      ],

      expressions: [
        'Arithmetic: {{ 10 + 20 }}',
        'String: {{ "Hello" + " Angular" }}',
        'Property: {{ title }}',
        'Function call: {{ getName() }}',
        'Ternary: {{ isLoggedIn ? "Yes" : "No" }}'
      ],

      examples: [

        {
          title: 'Basic Interpolation',

          code: `
export class AppComponent {
  title = 'Hello Angular';
}

<h1>{{ title }}</h1>
          `,

          explanation: `
Angular reads the value of "title" from the component and replaces 
{{ title }} with "Hello Angular" in the DOM.
          `
        },

        {
          title: 'Expression Interpolation',

          code: `
<h2>{{ 10 + 20 }}</h2>
          `,

          explanation: `
Angular evaluates the expression and displays the result (30).
          `
        },

        {
          title: 'Method Call',

          code: `
export class AppComponent {
  getMessage() {
    return 'Welcome User';
  }
}

<p>{{ getMessage() }}</p>
          `,

          explanation: `
Angular calls the function and displays the returned value.
          `
        },

        {
          title: 'String Concatenation',

          code: `
export class AppComponent {
  firstName = 'John';
  lastName = 'Doe';
}

<p>{{ firstName + ' ' + lastName }}</p>
          `,

          explanation: `
Combines two variables and displays full name dynamically.
          `
        },

        {
          title: 'Ternary Operator',

          code: `
export class AppComponent {
  isLoggedIn = true;
}

<p>{{ isLoggedIn ? 'Welcome' : 'Please Login' }}</p>
          `,

          explanation: `
Displays different values based on condition.
          `
        }

      ],

      attributeUsage: {

        title: 'Interpolation in Attributes',

        code: `
<img src="{{ imageUrl }}">
        `,

        explanation: `
Interpolation can be used inside attributes, but Angular recommends 
using property binding instead for better performance.
        `
      },

      limitations: [
        'Cannot handle complex logic',
        'Not suitable for event handling',
        'Not recommended for attributes (use property binding)',
        'Heavy computations affect performance'
      ],

      bestPractices: [
        'Keep expressions simple',
        'Avoid heavy calculations in template',
        'Use methods carefully (can impact performance)',
        'Prefer property binding for attributes'
      ],

      comparison: {

        interpolation: '{{ value }}',
        propertyBinding: '[value]="data"',

        explanation: `
Interpolation is mainly used for displaying text content, while 
property binding is used for setting DOM properties.
        `
      }

    }
  }

];