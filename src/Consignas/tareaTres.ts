let orderStatus: "pending" | "shipped" | "delivered";

orderStatus = "shipped";


enum LogLevel {
  Info = "Info",
  Warning = "Warning",
  Error = "Error"
}

function logMessage(level: LogLevel, message: string): void {
  console.log(`[${level}] ${message}`);
}

// Ejemplos:
logMessage(LogLevel.Info, "Aplicación iniciada");
logMessage(LogLevel.Warning, "Memoria cercana al límite");
logMessage(LogLevel.Error, "No se pudo conectar a la base de datos");

