FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS base
WORKDIR /app
EXPOSE 8080

FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
ARG BUILD_CONFIGURATION=Release
WORKDIR /src
COPY ["Presentation/BookStoreBackend.WebApi/BookStoreBackend.WebApi.csproj", "Presentation/BookStoreBackend.WebApi/"]
COPY ["Core/BookStoreBackend.Application/BookStoreBackend.Application.csproj", "Core/BookStoreBackend.Application/"]
COPY ["Core/BookStoreBackend.Domain/BookStoreBackend.Domain.csproj", "Core/BookStoreBackend.Domain/"]
COPY ["Infrastructure/BookStoreBackend.Persistence/BookStoreBackend.Persistence.csproj", "Infrastructure/BookStoreBackend.Persistence/"]
COPY ["Infrastructure/BookStoreBackend.Infrastructure/BookStoreBackend.Infrastructure.csproj", "Infrastructure/BookStoreBackend.Infrastructure/"]
RUN dotnet restore "./Presentation/BookStoreBackend.WebApi/BookStoreBackend.WebApi.csproj"
COPY . .
WORKDIR "/src/Presentation/BookStoreBackend.WebApi"
RUN dotnet build "./BookStoreBackend.WebApi.csproj" -c $BUILD_CONFIGURATION -o /app/build

FROM build AS publish
ARG BUILD_CONFIGURATION=Release
RUN dotnet publish "./BookStoreBackend.WebApi.csproj" -c $BUILD_CONFIGURATION -o /app/publish /p:UseAppHost=false

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "BookStoreBackend.WebApi.dll"]
