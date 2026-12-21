# \# GameHub — Gaming Backend Management Platform

# 

# GameHub is a full-stack gaming backend prototype designed to manage players, matches, scores, and dynamic leaderboard rankings through a modern Angular dashboard.

# 

# \## Features

# 

# \- Gaming administration dashboard

# \- Player registration and management

# \- Match creation and tracking

# \- Score submission and validation

# \- Duplicate username and score prevention

# \- Dynamic leaderboard ranking

# \- RESTful API integration

# \- Error handling and input validation

# \- Responsive dark-themed interface

# 

# \## Technology Stack

# 

# | Layer | Technology |

# |---|---|

# | Frontend | Angular 21, TypeScript, HTML, CSS |

# | Backend | ASP.NET Core .NET 10, C# |

# | Database | Microsoft SQL Server |

# | ORM | Entity Framework Core |

# | API Documentation | Swagger / OpenAPI |

# | Architecture | Layered Architecture |

# | Version Control | Git and GitHub |

# 

# \## System Architecture

# 

# ```mermaid

# flowchart TD

# &#x20;   A\[Angular Frontend] --> B\[ASP.NET Core REST API]

# &#x20;   B --> C\[Business Logic Layer]

# &#x20;   C --> D\[Data Access Layer]

# &#x20;   D --> E\[Entity Framework Core]

# &#x20;   E --> F\[(SQL Server)]

# ```

# 

# The backend follows a layered architecture to separate API endpoints, business rules, and database operations.

# 

# \## Database Design

# 

# ```mermaid

# erDiagram

# &#x20;   PLAYERS ||--o{ SCORES : receives

# &#x20;   MATCHES ||--o{ SCORES : contains

# 

# &#x20;   PLAYERS {

# &#x20;       int PlayerId PK

# &#x20;       string Username UK

# &#x20;       datetime CreatedAt

# &#x20;       bool IsActive

# &#x20;   }

# 

# &#x20;   MATCHES {

# &#x20;       int MatchId PK

# &#x20;       string MatchName

# &#x20;       string Status

# &#x20;       datetime CreatedAt

# &#x20;   }

# 

# &#x20;   SCORES {

# &#x20;       int ScoreId PK

# &#x20;       int PlayerId FK

# &#x20;       int MatchId FK

# &#x20;       int Points

# &#x20;       datetime CreatedAt

# &#x20;   }

# ```

# 

# A composite unique index on PlayerId and MatchId prevents duplicate score records for the same player and match.

# 

# \## API Endpoints

# 

# | Method | Endpoint | Description |

# |---|---|---|

# | GET | /api/Players | Retrieve all players |

# | GET | /api/Players/{id} | Retrieve a specific player |

# | POST | /api/Players | Register a player |

# | GET | /api/Matches | Retrieve all matches |

# | GET | /api/Matches/{id} | Retrieve a specific match |

# | POST | /api/Matches | Create a match |

# | GET | /api/Scores | Retrieve all scores |

# | GET | /api/Scores/{id} | Retrieve a specific score |

# | POST | /api/Scores | Submit a player score |

# | GET | /api/Scores/leaderboard | Retrieve player rankings |

# 

# \## Getting Started

# 

# \### Prerequisites

# 

# \- .NET 10 SDK

# \- Node.js and npm

# \- SQL Server

# \- Entity Framework Core CLI tools

# 

# \### Backend

# 

# Configure the SQL Server connection string for your local environment.

# 

# From the repository root:

# 

# ```bash

# dotnet restore

# dotnet build

# dotnet ef database update --project Backend/GameHub.DAL --startup-project Backend/GameHub.API

# dotnet run --project Backend/GameHub.API

# ```

# 

# Swagger documentation:

# 

# http://localhost:5199/swagger

# 

# \### Frontend

# 

# ```bash

# cd Frontend

# npm ci

# npx ng serve --proxy-config proxy.conf.json

# ```

# 

# Open:

# 

# http://localhost:4200

# 

# The Angular development proxy forwards API requests to the local ASP.NET Core backend.

# 

# \## Engineering Practices

# 

# \- Separation of Concerns

# \- Repository Pattern

# \- Dependency Injection

# \- Data Transfer Objects (DTOs)

# \- Asynchronous Programming

# \- Entity Framework Core Migrations

# \- LINQ Aggregation and Ranking

# \- Database Constraints

# \- HTTP Status Codes and Error Handling

# \- Feature Branch Git Workflow

# 

# \## Testing

# 

# Manual testing was performed through Swagger and the Angular interface to verify:

# 

# \- Successful player and match creation

# \- Data retrieval

# \- Duplicate username prevention

# \- Duplicate score prevention

# \- Input validation

# \- Missing resource handling

# \- Leaderboard calculations

# \- Frontend and backend integration

# 

# \## Future Improvements

# 

# \- Real-time leaderboard updates using SignalR

# \- Authentication and authorization

# \- Match lifecycle management

# \- Server-authoritative score validation

# \- Concurrent request handling

# \- Automated unit and integration tests

# \- Cloud deployment

# 

# \## Project Status

# 

# Functional local MVP developed as a personal portfolio project. It demonstrates gaming backend concepts and full-stack development practices rather than a complete multiplayer game.

# 

# \## Author

# 

# \*\*Sheika Albusafi\*\*

# 

# Software Development | .NET | Angular | SQL Server

# 

# GitHub: https://github.com/Shizl9

# 

# \## Development Approach

# 

# AI-assisted development tools were used to support implementation, debugging, and frontend design. The project includes manual integration and functional testing.

