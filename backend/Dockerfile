# --- Etapa 1: build com Maven + JDK 25 ---
FROM eclipse-temurin:25-jdk AS build
WORKDIR /app
COPY .mvn .mvn
COPY mvnw pom.xml ./
RUN chmod +x mvnw && ./mvnw -B -q dependency:go-offline
COPY src src
RUN ./mvnw -B -q package -DskipTests

# --- Etapa 2: imagem final só com o JRE ---
FROM eclipse-temurin:25-jre
WORKDIR /app
COPY --from=build /app/target/biblioteca-api-1.0.0.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
