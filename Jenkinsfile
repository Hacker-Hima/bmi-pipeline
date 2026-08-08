pipeline {
    agent any
    stages {
        stage('Install Dependencies') {
            steps {
                bat 'npm install'
            }
        }
        stage('Build React App') {
            steps {
                bat 'npm run build'
            }
        }
    }
    post {
        success {
            echo 'BMI React application built successfully!'
        }

        failure {
            echo 'BMI React application build failed!'
        }
    }
}