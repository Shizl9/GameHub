# GameHub Angular frontend

Overlay these files on the existing Angular CLI project at C:\GameHub\Frontend.
Do not replace the existing angular.json, package.json or node_modules.

Start the backend from C:\GameHub:
```cmd
dotnet run --project Backend/GameHub.API
```

Start frontend in a second CMD:
```cmd
cd /d C:\GameHub\Frontend
npx ng build
npx ng serve --proxy-config proxy.conf.json
```

Open http://localhost:4200. All services use relative /api URLs. The proxy forwards requests to http://localhost:5199.

Local MVP: no authentication, editing/deletion, match lifecycle changes or real-time push. Data refreshes through API reads and successful submissions.
