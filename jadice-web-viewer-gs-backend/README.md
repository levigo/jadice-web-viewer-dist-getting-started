# Jadice Web Viewer - Getting Started Guide

## Overview

The Jadice Web Viewer is a Spring Boot-based application that provides document viewing capabilities for web applications. This documentation covers the backend components of the Getting Started tutorial, focusing on the annotation handling, application configuration, and CORS settings.

## Core Components

### 1. Main Application Class

The `JadiceWebViewerApplicationGS` class serves as the entry point for the Spring Boot application:

- Initializes the Spring application context
- Imports necessary configurations including JWT security
- Configures component scanning for required packages
- Enables configuration properties

### 2. Annotation Handling

The backend offers two save handlers. A client selects one of them by its id when it saves annotations. Neither handler can be picked automatically by a client that sends no id: both build their target from the stream id of the save request, which such a client leaves empty.

| Handler id | Origin | Configuration prefix |
| --- | --- | --- |
| `SaveJadiceAnnotationsHandler` | Hand-written in this project, as an example of a custom handler | `annotation.save` |
| `HttpSaveJadiceAnnotationsHandler` | Ships with the jadice web toolkit | `webtoolkit.annotation.save.http` |

Both are configured in `application.yml` to store annotations on the test server of this project (`http://localhost:3000`).

The `SaveJadiceAnnotationsHandler` class shows how to write a save handler of your own:

- Implements the `SaveAnnotationsHandler` interface
- Converts annotations to binary format
- Transmits annotations to a remote HTTP server
- Supports both Bearer token and Basic authentication methods
- Handles HTTP response validation and error reporting

The jadice web toolkit registers every Spring bean that implements `SaveAnnotationsHandler` automatically. The handler id is the simple class name of the bean.

### 3. Annotation Configuration

The `AnnotationSaveConfiguration` class defines properties for the hand-written `SaveJadiceAnnotationsHandler`:

- Base URL for the annotation server
- Connection and request timeouts
- Authentication configuration (username/password or token)

### 4. Features provided by the jadice web viewer backend libraries

This project depends on the library of the jadice web viewer backend (`jadice-web-viewer-dist-backend`, classifier `lib`), which brings `jadice-web-viewer-dist-libs` with it. These libraries provide the following features, so this project does not implement them itself:

- **Annotation images**: the images of image annotations, such as signatures and QR codes. To serve your own images, set `jadice.webviewer.customization.annotation-images-path`.
- **Redaction types**: the annotation types `Mask` and `TextMask` are used for redaction on export. This is fixed and cannot be configured.
- **CORS**: a CORS filter for all paths, configured with the properties below.

| Property | Default |
| --- | --- |
| `webtoolkit.client.allowedOrigins` | All origins |
| `webtoolkit.client.allowedMethods` | `GET`, `HEAD`, `POST` |
| `webtoolkit.client.allowedHeaders` | All headers |
| `webtoolkit.client.exposedHeaders` | None |
| `webtoolkit.client.allowCredentials` | `false` |
| `webtoolkit.client.maxAge` | 1800 seconds |

Earlier versions of this project had a CORS filter of their own, configured under `cors.*`. Those properties are no longer read. Compared to that filter, origins are now exact values: wildcard patterns such as `http://*.example.com` are not supported, and credentials are not allowed unless you set `webtoolkit.client.allowCredentials`.

## Configuration Examples

The application can be configured via `application.yml`.

## Security Considerations

- Authentication is configurable for annotation saving
- Supports both Basic Authentication and Bearer Token methods
- CORS allows all origins by default. Restrict `webtoolkit.client.allowedOrigins` to the origins of your frontends for anything other than local development.
- The backend does not authenticate its callers: the auto-configuration of Spring Security is switched off in `application.yml`.
- `application.yml` binds the server and the management port to all network interfaces (`0.0.0.0`) and exposes all management endpoints on port 8000. For local development, set `server.address` and `management.server.address` to `127.0.0.1`. For any other use, protect the server and restrict `management.endpoints.web.exposure.include`.

## System Requirements

- Java Runtime Environment (JRE) 21 or higher
- Spring Boot compatible environment
- Network connectivity for annotation saving (if configured)

## Getting Started

1. Configure the application using `application.yml`
2. Set up your license in the configuration
3. Run the application using for instance:
   ```
   java -jar -Dspring.config.location=./application.yml jadice-web-viewer-gs-backend-1.0.0-SNAPSHOT.jar -Djwt.log.dir=/tmp
   ```
4. The jadice wev viewer backend should be running at `http://localhost:8080`

## Implementation Notes

The application is designed with a modular architecture:
- Spring Boot for application framework
- Component-based design for extensibility
- Configuration-driven functionality
- Support for various document formats and annotation types

This documentation provides an overview of the backend components for the Jadice Web Viewer Getting Started tutorial. For more detailed information, refer to the complete Jadice Web Viewer documentation.