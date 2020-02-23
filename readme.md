# web-tests-cypress
This project is written in Javascript using Cypress and Applitools eyes.

## Task Given

As a Xero User,
In order to manage my business successfully,
I want to be able to add an “ANZ (NZ)” bank account inside any Xero Organisation.

## Soulution:

### **What**



> These are my highest priority tests.

### **How**

I have choosen to use **[Cypress](https://www.cypress.io/)** to write these tests. 

### **Why**

 #### Cypress

* Cypress is a next generation front end testing tool built for the modern web.
* Cypress makes it simple to , 
    - Set up tests
    - Write tests
    - Run tests &
    - Debug tests

Cypress is most often compared to Selenium; however Cypress is both fundamentally and architecturally different. Cypress is not constrained by the same restrictions as Selenium.

> [more info here](https://docs.cypress.io/guides/overview/why-cypress.html#In-a-nutshell)

## Set Up Your Development Environment

## System requirements

Cypress is a desktop application that is installed on your computer. The desktop application supports these operating systems:

* macOS 10.9 and above (64-bit only)
* Linux Ubuntu 12.04 and above, Fedora 21 and Debian 8 (64-bit only)
* Windows 7 and above

> [more info here](https://docs.cypress.io/guides/getting-started/installing-cypress.html#System-requirements)

## Pre-requisites 
    Follow below links and set up node and git.
* [How to Install and Use Node.js and npm (Mac, Windows, Linux)](https://www.taniarascia.com/how-to-install-and-use-node-js-and-npm-mac-and-windows/)
>Versions I have used `node:v10.15.3` and `npm:6.4.1`. 
* [How to set up Git](https://git-scm.com/book/en/v2/Getting-Started-Installing-Git)

## How to Run the tests in this repository

    Follow the below steps in order using a Terminal or Command prompt.

1. **`cd`** - navigate to a path you want to clone this framework e.g.`" Windows: cd C:\ "` or `"MAC: 'cd /Users/{username}/'"`

2. **`mkdir automation`**  -  create a new directory with name automation

3. **`cd automation`** - navigate to the folder named automation 

4. **`git init`** - initialise empty git repo
5. **`git clone https://github.com/methun91/web-tests-cypress.git`** - Clone this repository.
6. **`cd web-tests-cypress`** 
7. **`npm install`** - get all locally required dependencies under node_modules 
> This step might take a while only during first time setup.

8. **`npm run e2e`** to run all the tests. You will see the tests running in chrome and the logs appearing in the console. 

*Note:*

 * If you want to open cypress to manually debug stuff from the home directory use `cypress open`
  
## Results

* Screenshots will be automatically appearing under the `screenshot` directory if something goes wrong.
* Cypress can also produce vedios if you are using electron browser instead of chrome.
* Html reports will be generated in the folder `mochawesome-report`
