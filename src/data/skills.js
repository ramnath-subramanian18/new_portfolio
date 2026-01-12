export const skillsData = {
  intro: "I love to learn new things and experiment with new technologies.\nThese are some of the major languages, technologies, tools and platforms I have worked with:",
  skills: [
    {
      title: "Networking & Infrastructure",
      items: [
        { icon: "images/skills/Ansible_logo.svg.png", title: "Ansible" },
        { icon: "images/skills/f5.png", title: "F5 BIG-IP" },
        { icon: "images/skills/cisco.png", title: "Cisco IOS" },
  { icon: "images/skills/paloalto.jpeg", title: "Palo Alto" },
        { icon: "images/skills/zabbix.png", title: "Zabbix" },
        { icon: "images/skills/grafana.png", title: "Grafana" },
        { icon: "images/skills/splunk.png", title: "Splunk" },
        { icon: "images/skills/network.png", title: "Network Design" }
      ]
    },
    {
      title: "FullStack",
      items: [
        { icon: "images/skills/python.png", title: "Python" },
        { icon: "images/skills/js.png", title: "JavaScript" },
        { icon: "images/skills/java.png", title: "Java" },
        { icon: "images/skills/php.png", title: "PHP" },
        { icon: "images/skills/html.webp", title: "HTML" },
        { icon: "images/skills/css.png", title: "CSS" },
        { icon: "images/skills/bash.png", title: "Bash" },
        { icon: "images/skills/plsql.png", title: "PL/SQL" }
      ]
    },
    {
      title: "Frameworks & Technologies",
      items: [
        { icon: "images/skills/react.png", title: "React" },
        { icon: "images/skills/nodejs.png", title: "Nodejs" },
        { icon: "images/skills/docker.png", title: "Docker" },
        { icon: "images/skills/pyspark.png", title: "Pyspark" },
        { icon: "images/skills/hadoop.png", title: "Hadoop" },
        { icon: "images/skills/flask.png", title: "Flask" }
      ]
    },
    {
      title: "Databases",
      items: [
        { icon: "images/skills/mysql.png", title: "MySQL" },
  { icon: "images/skills/mongo-db.png", title: "Mongo" },
        { icon: "images/skills/redis.webp", title: "Redis" },
        { icon: "images/skills/mssql.png", title: "MsSql" },
        { icon: "images/skills/kafka.png", title: "Kafka" },
        { icon: "images/skills/elastic.jpeg", title: "ELK" }
      ]
    }
  ]
};

// Backwards-compatible alias for components expecting `skills` (export the array expected by components)
export const skills = skillsData.skills;


