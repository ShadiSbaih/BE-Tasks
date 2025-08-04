"use strict";
// DATABASE SCHEMA FLOW DIAGRAM CODE
// Convert this to your preferred diagramming tool (Mermaid, PlantUML, Draw.io, etc.)
/*
=== ENTITY RELATIONSHIP DIAGRAM FLOW ===

ENTITIES:
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│    User     │    │   Course    │    │   Booking   │
├─────────────┤    ├─────────────┤    ├─────────────┤
│ id: string  │    │ id: string  │    │ id: string  │
│ name: string│    │ title: str  │    │ userId: str │
│ email: str  │    │ description │    │ courseId: str│
└─────────────┘    └─────────────┘    │ date: string│
                                      └─────────────┘

RELATIONSHIPS:
User (1) ──────── (N) Booking (N) ──────── (1) Course
       has many              belongs to

MERMAID DIAGRAM CODE:
```mermaid
erDiagram
    User {
        string id PK
        string name
        string email
    }
    
    Course {
        string id PK
        string title
        string description
    }
    
    Booking {
        string id PK
        string userId FK
        string courseId FK
        string date
    }
    
    User ||--o{ Booking : "has many"
    Course ||--o{ Booking : "enrolled in"
```

PLANTUML DIAGRAM CODE:
```plantuml
@startuml
entity User {
    * id : string <<PK>>
    --
    name : string
    email : string
}

entity Course {
    * id : string <<PK>>
    --
    title : string
    description : string
}

entity Booking {
    * id : string <<PK>>
    --
    * userId : string <<FK>>
    * courseId : string <<FK>>
    date : string
}

User ||--o{ Booking
Course ||--o{ Booking
@enduml
```

DATA FLOW ARCHITECTURE:
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│  Data Layer │    │ Repository  │    │ Application │
│             │    │   Layer     │    │   Layer     │
├─────────────┤    ├─────────────┤    ├─────────────┤
│ users.ts    │◄──►│UserRepo     │◄──►│ test.ts     │
│ courses.ts  │◄──►│CourseRepo   │◄──►│ (business   │
│ bookings.ts │◄──►│BookingRepo  │◄──►│  logic)     │
└─────────────┘    └─────────────┘    └─────────────┘
       ▲                   ▲                   ▲
       │                   │                   │
   ┌─────────┐         ┌─────────┐         ┌─────────┐
   │ Models  │         │Interface│         │  CRUD   │
   │ User    │         │IRepository│       │Operations│
   │ Course  │         │BaseRepo │         │         │
   │ Booking │         │         │         │         │
   └─────────┘         └─────────┘         └─────────┘

REPOSITORY PATTERN FLOW:
IRepository (Interface)
    ▲
    │ implements
    │
BaseRepository (Abstract)
    ▲
    │ extends
    ├── UserRepository
    ├── CourseRepository
    └── BookingRepository

CRUD OPERATIONS FLOW:
┌─────────────┐
│   CREATE    │ ──► add new entity to array
├─────────────┤
│    READ     │ ──► getAll() / getById() / findBy()
├─────────────┤
│   UPDATE    │ ──► find by id → merge changes
├─────────────┤
│   DELETE    │ ──► find by id → remove from array
└─────────────┘

BUSINESS LOGIC FLOW:
1. User Management:
   Create User → Validate → Store → Return User

2. Course Management:
   Create Course → Validate → Store → Return Course

3. Booking Process:
   User selects Course → Create Booking → Link User & Course → Store

4. Query Operations:
   Get User Bookings → Filter by userId → Join with Courses
   Get Course Enrollments → Filter by courseId → Join with Users

SEQUENCE DIAGRAM (PlantUML):
```plantuml
@startuml
participant Client
participant UserRepo
participant CourseRepo
participant BookingRepo
participant Data

Client -> UserRepo: getById("1")
UserRepo -> Data: find user in users array
Data -> UserRepo: return user
UserRepo -> Client: return user

Client -> BookingRepo: findBy({userId: "1"})
BookingRepo -> Data: filter bookings array
Data -> BookingRepo: return user bookings
BookingRepo -> Client: return bookings

Client -> CourseRepo: getById(courseId)
CourseRepo -> Data: find course in courses array
Data -> CourseRepo: return course
CourseRepo -> Client: return course details
@enduml
```

CLASS DIAGRAM (PlantUML):
```plantuml
@startuml
interface IRepository<T> {
    +getAll(): Promise<T[]>
    +getById(id: string): Promise<T>
    +create(item: T): Promise<T>
    +update(id: string, updates: Partial<T>): Promise<T>
    +delete(id: string): Promise<boolean>
    +findBy(filter: Partial<T>): Promise<T[]>
}

class BaseRepository<T> implements IRepository {
    #items: T[]
    +constructor(initialData: T[])
    +getAll(): Promise<T[]>
    +getById(id: string): Promise<T>
    +create(item: T): Promise<T>
    +update(id: string, updates: Partial<T>): Promise<T>
    +delete(id: string): Promise<boolean>
    +findBy(filter: Partial<T>): Promise<T[]>
}

class UserRepository extends BaseRepository {
    +constructor()
}

class CourseRepository extends BaseRepository {
    +constructor()
}

class BookingRepository extends BaseRepository {
    +constructor()
}

class User {
    +id: string
    +name: string
    +email: string
}

class Course {
    +id: string
    +title: string
    +description: string
}

class Booking {
    +id: string
    +userId: string
    +courseId: string
    +date: string
}

UserRepository --> User
CourseRepository --> Course
BookingRepository --> Booking
@enduml
```

SYSTEM ARCHITECTURE FLOW:
┌─────────────────────────────────────────────────────┐
│                Application Layer                    │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐ │
│  │   test.ts   │  │ Future API  │  │ Future UI   │ │
│  │ (Demo/Test) │  │   Layer     │  │   Layer     │ │
│  └─────────────┘  └─────────────┘  └─────────────┘ │
└─────────────────────────────────────────────────────┘
                         │
┌─────────────────────────────────────────────────────┐
│                Repository Layer                     │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐ │
│  │    User     │  │   Course    │  │   Booking   │ │
│  │ Repository  │  │ Repository  │  │ Repository  │ │
│  └─────────────┘  └─────────────┘  └─────────────┘ │
└─────────────────────────────────────────────────────┘
                         │
┌─────────────────────────────────────────────────────┐
│                  Data Layer                         │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐ │
│  │  users.ts   │  │ courses.ts  │  │ bookings.ts │ │
│  │ (In-Memory) │  │ (In-Memory) │  │ (In-Memory) │ │
│  └─────────────┘  └─────────────┘  └─────────────┘ │
└─────────────────────────────────────────────────────┘
                         │
┌─────────────────────────────────────────────────────┐
│                  Model Layer                        │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐ │
│  │    User     │  │   Course    │  │   Booking   │ │
│  │ Interface   │  │ Interface   │  │ Interface   │ │
│  └─────────────┘  └─────────────┘  └─────────────┘ │
└─────────────────────────────────────────────────────┘

DATA RELATIONSHIP FLOW:
User.id ←─────────── Booking.userId
Course.id ←─────────── Booking.courseId

This creates a Many-to-Many relationship between Users and Courses
through the Booking junction table.

QUERY PATTERNS:
1. Get all bookings for a user:
   bookingRepo.findBy({ userId: "1" })

2. Get all bookings for a course:
   bookingRepo.findBy({ courseId: "1" })

3. Get user's enrolled courses:
   bookings = bookingRepo.findBy({ userId })
   → for each booking: courseRepo.getById(booking.courseId)

4. Get course enrollments:
   bookings = bookingRepo.findBy({ courseId })
   → for each booking: userRepo.getById(booking.userId)
*/
