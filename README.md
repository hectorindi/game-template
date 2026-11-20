# Game Template (Release the Kraken)

## Spec
https://github.com/innov8-igaming/meta-i-001-krakens-big-booty

## Install Node js

***Important***: Use version 16.16.0 of Node.js. You can download it from [here](https://nodejs.org/ja/blog/release/v16.16.0)

To check your Node.js version, open your terminal and run `node -v`. If your version is higher than 16, you can use nvm (Node Version Manager).

For Windows users, you can install nvm from [this link](https://github.com/coreybutler/nvm-windows#readme).

For macOS users, you can install nvm from [this link](https://github.com/nvm-sh/nvm)
For Apple Silicon architecture, use nvm to install the intel version of Node. This is due to compatibility issues with some dependencies.

## Run Local Builds

After pulling your game from bitbucket, open the vscode workspace (`project.code-workspace`). You can then switch to the Run and Debug view, select `Run Game (Development)` and press the play button.
This will download all dependencies, launch the game in Chrome and connect the debugger.

To make a production build, you can select `Build Game (Production)` or to run the game, select `Run Game (Production)`.
You can select `Clean Workspace` to clear build caches and dependencies.

## Build from the command line

After downloading your game repository, navigate to your project folder and run:

`npm run install`

This will pull all dependencies.

then run

`npm run build:dev` for a development build or
`npm run build:prod` for a production build.

to produce your builds.

Builds are located in `dist/game`.

To perform a clean build, First run `nvm run clean` from a terminal, then the above commands.