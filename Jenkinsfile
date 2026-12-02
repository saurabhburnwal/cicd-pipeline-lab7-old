pipeline {
    agent any

    options {
        skipDefaultCheckout()
    }

    triggers {
        pollSCM('* * * * *')    // check GitHub for new commits every minute
    }

    environment {
        IMAGE = 'fine-app'
        DEPLOYED_BY = "Jenkins build #${env.BUILD_NUMBER}"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                sh 'git log -1 --oneline'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build') {
            steps {
                sh 'npm run build'
                sh 'docker build -q -t $IMAGE:$BUILD_NUMBER .'
            }
        }

        stage('Deploy') {
            steps {
                sh 'docker rm -f fine-app || true'
                sh 'docker run -d --name fine-app -p 3000:3000 $IMAGE:$BUILD_NUMBER'
            }
        }

        stage('Smoke Test') {
            steps {
                sh '''
                    sleep 3
                    curl -fsS http://host.docker.internal:3000/health | tee health.json
                    grep -q "Jenkins build #$BUILD_NUMBER" health.json
                '''
            }
        }
    }

    post {
        success {
            echo "fine-app build ${env.BUILD_NUMBER} is live at http://localhost:3000"
        }
        failure {
            echo "Build ${env.BUILD_NUMBER} failed"
        }
    }
}
