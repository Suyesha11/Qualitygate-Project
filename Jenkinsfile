pipeline {
    // 'agent any' means it will run directly on your local Mac's Jenkins worker 
    // using the Node.js installation you already have locally.
    agent any

    environment {
        // Ensuring Jenkins can find your local Node and NPM installations
        PATH = "/usr/local/bin:/opt/homebrew/bin:$PATH"
    }

    stages {
        stage('Checkout') {
            steps {
                // If you are pasting this script directly in Jenkins UI, 
                // you need to tell Jenkins where the local folder is.
                // Note: Change this path if Jenkins checks out the repo differently.
                dir('/Users/aniket.kapdule/projects/personal/pers_sui_project/QualityGate') {
                    echo "Directory located."
                }
            }
        }

        stage('Install Dependencies') {
            steps {
                dir('/Users/aniket.kapdule/projects/personal/pers_sui_project/QualityGate') {
                    sh 'npm install'
                    // Installs the necessary browser binaries for Playwright
                    sh 'npx playwright install chromium' 
                }
            }
        }

        stage('Run Playwright Tests') {
            steps {
                dir('/Users/aniket.kapdule/projects/personal/pers_sui_project/QualityGate') {
                    // Running the tests
                    sh 'npx playwright test'
                }
            }
        }
    }

    post {
        always {
            dir('/Users/aniket.kapdule/projects/personal/pers_sui_project/QualityGate') {
                // This tells Jenkins to save the HTML report so you can view it in the Jenkins UI
                archiveArtifacts artifacts: 'playwright-report/**/*', allowEmptyArchive: true
            }
        }
    }
}
