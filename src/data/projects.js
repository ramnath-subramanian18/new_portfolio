export const projects = [
  {
    image: "images/projects/split-up.png",
    title: "Smart Expense Tracker",
    bullets: [
      "Developed a full-stack Splitwise-like app for managing and categorizing bank transactions using ChatGPT API.",
      "Built group and individual expense management with cost splitting and transaction analysis.",
      "Implemented Spring Boot (JWT), React, and Flask microservice architecture, containerized with Docker, and deployed online with centralized logging via Datazap and MongoDB storage."
    ],
    links: [
      { code: "https://github.com/ramnath-subramanian18/Split-up" }
    ],
    tags: ["Spring Boot", "React", "Flask", "Docker", "MongoDB", "ChatGPT API", "JWT"]
  },
  {
    image: "images/projects/reddit.webp",
    title: "Real-time NER of Reddit Comments",
    bullets: [
      "Developed a Python application with Reddit Python SDK to stream subreddit comments and push to Kafka.",
      "Used PySpark's streaming feature to filter named entities from topic comments using spaCy and push to LogStash.",
      "Created a Kibana dashboard for visualizing named entities and analyzing subreddit trends."
    ],
    links: [
      { code: "https://github.com/sramnath123/Real-time-NER-of-Reddit-Comments" }
    ],
    tags: ["Pyspark", "ELK", "Kafka", "Python"]
  },
  {
    image: "images/projects/quiet-hours-poster.jpg",
    title: "Automatic Email Label",
    bullets: [
      "Created an email classification system using a decision tree classifier with 88% accuracy.",
      "Integrated ChatGPT for handling unknown labels.",
      "Built a React frontend and Flask backend with JWT authentication and MongoDB storage.",
      "Containerized modules with Docker Compose for easy deployment."
    ],
    links: [
      { code: "https://github.com/ramnath-subramanian18/Email_label_backend" }
    ],
    tags: ["Flask", "MongoDB", "React", "Docker", "Decision tree"]
  },
  {
    image: "images/projects/kmean.jpg",
    title: "Enhanced K-mean with Automated k estimation and Outlier Detection",
    bullets: [
      "Implemented an automated Elbow Method for optimal k estimation.",
      "Introduced Naïve-Sharding to accelerate convergence.",
      "Built an auto-encoder neural network for detecting outliers."
    ],
    links: [
      { code: "https://github.com/sramnath123/Enhanced-k-mean-with-automated-k-estimation-and-outlier-detection-using-auto-encoder-neural-network" }
    ],
    tags: ["Python", "autoencoder", "Scikit-learn"]
  },
  {
    image: "images/projects/stock.jpeg",
    title: "Live Stock Market Prediction",
    bullets: [
      "Developed an LSTM model for stock market prediction using Yahoo time series data.",
      "Streamed live stock data to Kafka topics for real-time prediction and model updates.",
      "Visualized actual vs predicted values using Matplotlib."
    ],
    links: [
      { code: "https://github.com/ramnath-subramanian18" }
    ],
    tags: ["Kafka", "Python", "LSTM", "Matplotlib"]
  },
  {
    image: "images/projects/pothole.png",
    title: "Pothole Detection and Mapping Android Application",
    bullets: [
      "Developed an Android application that detects potholes using Inception V3 and transfer learning.",
      "Plotted detected pothole locations on Google Maps.",
      "Implemented notifications to alert local authorities."
    ],
    links: [
      { code: "https://github.com/sramnath123/PotholeDetector" }
    ],
    tags: ["Python", "Android Studio", "Firebase", "Transfer Learning", "Google Maps API", "Inception V3"]
  },
  {
    image: "images/projects/movie.jpg",
    title: "Movie Search Engine",
    bullets: [
      "Built a movie search engine using plot summaries and MapReduce for scalability.",
      "Used TF-IDF and cosine similarity for document correlation.",
      "Applied NLTK for preprocessing and named entity recognition."
    ],
    links: [
      { code: "https://github.com/sramnath123/Wordcount-and-movie-search" }
    ],
    tags: ["Pyspark", "NLTK", "NLP"]
  },
  {
    image: "images/projects/linux.png",
    title: "Encrypted File System",
    bullets: [
      "Implemented an encrypted file system in Java using SHA256 hashing for password validation.",
      "Encrypted file chunks and generated HMACs for data integrity.",
      "Optimized read/write performance with efficient encryption/decryption."
    ],
    links: [
      { code: "https://github.com/sramnath123/Encrypted-File-System" }
    ],
    tags: ["Java"]
  },
  {
    image: "images/projects/face_mask.png",
    title: "Covid-19 Preventive Measures",
    bullets: [
      "Integrated a CNN based on MobileNet V2 to detect face masks with 96% test accuracy.",
      "Deployed a contactless temperature sensor integration for body temperature checks."
    ],
    links: [
      { code: "https://github.com/sramnath123/Covid-19-Preventive-Measures" }
    ],
    tags: ["MobileNet V2", "OpenCV", "CNN", "Arduino"]
  },
  {
    image: "images/projects/parking.jpeg",
    title: "IoT and Digital Image Processing Based Parking System",
    bullets: [
      "Built a web-based parking system allowing users to book slots in advance.",
      "Implemented vehicle number plate detection for security using OCR."
    ],
    links: [
      { code: "https://github.com/sramnath123/Website-Based-Parking-System-using-IoT" }
    ],
    tags: ["PHP", "MySQL", "OpenCV", "PyTesseract"]
  },
  {
    image: "images/projects/doordash.jpeg",
    title: "Designed a database for a delivery system",
    bullets: [
      "Designed and implemented a complete database for a delivery application using Oracle 19c.",
      "Performed requirements gathering, ER modelling, and relational schema design."
    ],
    links: [
      { code: "https://github.com/ramnath-subramanian18" }
    ],
    tags: ["Oracle 19c"]
  },
  {
    image: "images/projects/new_try.jpg",
    title: "Building Linear Models",
    bullets: [
      "Developed a linear model to analyze the relationship between PSA (Serum Prostate-Specific Antigen) levels and quantitative predictors."
    ],
    links: [
      { code: "https://github.com/ramnath-subramanian18" }
    ],
    tags: ["R Studio", "R"]
  }
];