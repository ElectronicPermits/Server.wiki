# API Documentation
This is a (rough) list of the documentation. All the endpoints are V1 and the endpoints should be prepended with "/v1".

## Feedback
### POST /ratings
+ app\_signature
+ consumer\_id
+ permit\_beacon\_id || permit\_number

Optional:
+ rating
    + rating (number)
    + comments (optional)

### POST /services
+ app\_signature
+ consumer\_id
+ permit\_beacon\_id || permit\_number

Optional:
+ service:
    + start\_latitude
    + start\_longitude
    + end\_latitude
    + end\_longitude
    + start\_time
    + end\_time
    + estimated\_cost
    + actual\_cost

## Issuing Violations
### POST /violations (Creation)
+ app\_signature
+ consumer\_id? Not yet...
+ permit\_beacon\_id || permit\_number

+ violation
    + name
    + description
    + ordinance
    + issue\_date
    + open

### PATCH/PUT /violations/id (Update)

## Managing Permits
### GET /permits (View)
+ id (beacon\_id)

### POST /permits (Creation)
+ service\_type (name) (REQUIRED)
+ permitable (REQUIRED)
    + vehicle: license\_plate
    + company: name
    + person: id
+ permit
    + permit\_number (REQUIRED)
    + beacon\_id (REQUIRED)
    + status
    + valid
    + training\_completion\_date
    + permit\_expiration\_date

### PATCH /permits (Update)
+ service\_type (name) (REQUIRED)
+ permitable (REQUIRED)
    + vehicle: license\_plate
    + company: name
    + person: id
+ permit
    + permit\_number (REQUIRED)
    + beacon\_id (REQUIRED)
    + status
    + valid
    + training\_completion\_date
    + permit\_expiration\_date

## Managing Vehicles
### POST /vehicles (Creation)
+ vehicle
    + make
    + model
    + license\_plate

### GET /vehicles/:license\_plate (View)

### PATCH /vehicles/:license\_plate (Update)
+ vehicle
    + make
    + model
    + license\_plate

## Managing Companies
### POST /companies (Creation)
+ company
    + name (unique)
+ address (Optional)

### GET /companies/:name (View)

### PATCH /companies/:name (Update)
+ company
    + name
+ person
    + action (add|remove)
    + person (id)

## Managing People
### POST /people (Creation)
+ person
    + first\_name
    + last\_name
+ address
    + address

### GET /people/:id (View)

### PATCH /people/:id (Update)
+ person
    + first\_name
    + last\_name
+ vehicle (optional)
    + action: (add|remove)
    + license\_plate
+ address (optional)
    + line1
    + line2
    + city
    + state
    + zipcode

#### Update/Add address
See updating people and companies

#### Add/Remove vehicle to person
See updating people

#### Add/Remove person to company
See updating company

## Managing Service Types
### GET /service\_types/:name (View)

### POST /service\_types (Creation)
+ service\_type
    + name
    + description

### DELETE /service\_types/:name (deletion)


# Notes
Consumer id should be anonymized! All data is public information! UUID?

I need to add code examples

