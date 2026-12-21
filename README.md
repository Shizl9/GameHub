\# GameHub



\*\*Full-Stack Gaming Backend Management Platform\*\*



GameHub is a personal portfolio project designed to manage players, matches, scores, and dynamic leaderboard rankings through a modern gaming dashboard.



\## Technology Stack



\- Frontend: Angular 21, TypeScript, HTML, CSS

\- Backend: ASP.NET Core .NET 10, C#

\- Database: Microsoft SQL Server

\- ORM: Entity Framework Core

\- API Documentation: Swagger / OpenAPI

\- Architecture: Layered Architecture

\- Version Control: Git and GitHub



\## Features



\- Gaming administration dashboard

\- Player registration and management

\- Match creation and tracking

\- Score submission and validation

\- Dynamic leaderboard ranking

\- Duplicate username and score prevention

\- RESTful API integration

\- Responsive dark-themed interface



\## System Architecture



```mermaid

flowchart TD

&#x20;   A\[Angular Frontend] --> B\[ASP.NET Core API]

&#x20;   B --> C\[Business Logic Layer]

&#x20;   C --> D\[Data Access Layer]

&#x20;   D --> E\[Entity Framework Core]

&#x20;   E --> F\[(SQL Server)]

```



\## Database Design



```mermaid

erDiagram

&#x20;   PLAYERS ||--o{ SCORES : receives

&#x20;   MATCHES ||--o{ SCORES : contains



&#x20;   PLAYERS {

&#x20;       int PlayerId PK

&#x20;       string Username UK

&#x20;       datetime CreatedAt

&#x20;       bool IsActive

&#x20;   }



&#x20;   MATCHES {

&#x20;       int MatchId PK

&#x20;       string MatchName

&#x20;       string Status

&#x20;       datetime CreatedAt

&#x20;   }



&#x20;   SCORES {

&#x20;       int ScoreId PK

&#x20;       int PlayerId FK

&#x20;       int MatchId FK

&#x20;       int Points

&#x20;       datetime CreatedAt

&#x20;   }

```



\## API Endpoints



| Method | Endpoint |

|---|---|

| GET | /api/Players |

| GET | /api/Players/{id} |

| POST | /api/Players |

| GET | /api/Matches |

| GET | /api/Matches/{id} |

| POST | /api/Matches |

| GET | /api/Scores |

| GET | /api/Scores/{id} |

| POST | /api/Scores |

| GET | /api/Scores/leaderboard |



\## Getting Started



Prerequisites: .NET 10 SDK, Node.js, npm, SQL Server and EF Core CLI tools.



Configure the SQL Server connection string before running the backend.



\### Backend



```bash

dotnet restore

dotnet build

dotnet ef database update --project Backend/GameHub.DAL --startup-project Backend/GameHub.API

dotnet run --project Backend/GameHub.API

```



Swagger: http://localhost:5199/swagger



\### Frontend



```bash

cd Frontend

npm ci

npx ng serve --proxy-config proxy.conf.json

```



Application: http://localhost:4200



\## Engineering Practices



\- Separation of Concerns

\- Repository Pattern

\- Dependency Injection

\- Data Transfer Objects

\- Asynchronous Programming

\- Entity Framework Core Migrations

\- LINQ Aggregation

\- Database Constraints

\- Input Validation

\- Error Handling

\- Feature Branch Workflow



\## Testing



Manual API and frontend integration testing covers player registration, match creation, score submission, duplicate prevention, input validation and leaderboard calculations.



\## Future Improvements



\- SignalR real-time leaderboard updates

\- Authentication and authorization

\- Match lifecycle management

\- Server-authoritative score validation

\- Concurrent request handling

\- Automated testing

\- Cloud deployment



\## Project Status



Functional local MVP demonstrating full-stack development and gaming backend concepts.



AI-assisted development tools were used for implementation, debugging and frontend design.



\## Author



\*\*Sheika Albusafi\*\*



Software Development | .NET | Angular | SQL Server



GitHub: https://github.com/Shizl9

