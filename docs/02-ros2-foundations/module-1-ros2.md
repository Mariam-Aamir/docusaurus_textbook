---
sidebar_position: 1
---

# Module 1: ROS 2 Foundations

The Robot Operating System (ROS) is a set of software libraries and tools that help you build robot applications. It is not an operating system in the traditional sense, but a flexible framework for writing robot software. ROS 2 is the second generation of ROS, redesigned from the ground up to be more robust, secure, and scalable.

## Core Concepts of ROS 2

ROS 2 applications are a collection of processes, called **nodes**, that communicate with each other. This distributed architecture allows for modularity and scalability. Each node is responsible for a specific task, such as controlling a motor, reading a sensor, or planning a path.

The communication between nodes is handled by the ROS 2 communication system, which is built on top of the Data Distribution Service (DDS) standard. ROS 2 provides several communication patterns:

*   **Topics**: Nodes can publish messages to a **topic** and subscribe to a topic to receive messages. This is a one-to-many communication pattern, ideal for streaming data like sensor readings.
*   **Services**: A node can provide a **service**, which allows other nodes to make a request and receive a response. This is a one-to-one communication pattern, suitable for remote procedure calls.
*   **Actions**: Actions are similar to services but are used for long-running tasks. A client can send a goal to an action server, which will execute the task and provide feedback and a final result.

## The ROS 2 Command Line Interface (CLI)

ROS 2 provides a powerful command-line interface (CLI) for interacting with ROS 2 applications. The `ros2` command is the main entry point for the CLI. Here are some of the most common `ros2` commands:

*   `ros2 run <package_name> <executable_name>`: Runs a ROS 2 node.
*   `ros2 node list`: Lists all running nodes.
*   `ros2 topic list`: Lists all topics.
*   `ros2 topic echo <topic_name>`: Prints messages published to a topic.
*   `ros2 service list`: Lists all services.
*   `ros2 service call <service_name> <service_type> <request>`: Calls a service.
*   `ros2 action list`: Lists all actions.
*   `ros2 action send_goal <action_name> <action_type> <goal>`: Sends a goal to an action.

## ROS 2 Packages

A ROS 2 **package** is a directory containing one or more nodes, along with other files like launch files, configuration files, and documentation. Packages are the basic unit of software organization in ROS 2. You can create your own packages or use packages created by others.

## The ROS 2 Build System

ROS 2 uses `colcon` as its build system. `colcon` is a command-line tool for building and installing ROS 2 packages. It supports multiple build systems, including CMake and Python setuptools.

This module provides the foundational knowledge of ROS 2. In the next section, we will get our hands dirty with some practical examples.