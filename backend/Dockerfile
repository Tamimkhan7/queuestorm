FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY QueueStorm.Api/QueueStorm.Api.csproj QueueStorm.Api/
RUN dotnet restore QueueStorm.Api/QueueStorm.Api.csproj
COPY . .
RUN dotnet publish QueueStorm.Api/QueueStorm.Api.csproj -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY --from=build /app/publish .
EXPOSE 8080
ENV ASPNETCORE_URLS=http://+:8080
ENTRYPOINT ["dotnet", "QueueStorm.Api.dll"]