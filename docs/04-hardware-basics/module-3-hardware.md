---
sidebar_position: 1
---

# Module 3: Hardware Basics

Understanding the fundamental hardware components is crucial for anyone involved in building or working with robots. This module introduces the core building blocks of robotic systems: sensors for perception, actuators for movement, microcontrollers/microprocessors for computation, and power systems for energy.

## Sensors: The Robot's Eyes and Ears

Sensors allow a robot to perceive its environment and its own internal state. They convert physical phenomena (light, distance, temperature, force, etc.) into electrical signals that the robot's control system can interpret.

### Types of Sensors:

*   **Proximity Sensors**: Detect the presence of objects without physical contact. Examples include:
    *   **Infrared (IR) Sensors**: Measure distance based on the reflection of IR light.
    *   **Ultrasonic Sensors**: Use sound waves to determine distance, similar to how bats navigate.
*   **Distance Sensors**: Provide more precise measurements of distance to objects.
    *   **Lidar (Light Detection and Ranging)**: Uses pulsed laser light to measure distances to the Earth's surface, often used for mapping and navigation.
    *   **Radar (Radio Detection and Ranging)**: Uses radio waves to determine the range, angle, or velocity of objects.
*   **Vision Sensors (Cameras)**: Capture visual information, essential for object recognition, tracking, and mapping.
    *   **Monocular Cameras**: Standard 2D cameras.
    *   **Stereo Cameras**: Two cameras spaced apart to perceive depth.
    *   **Depth Cameras (e.g., Intel RealSense, Microsoft Kinect)**: Provide depth information directly using structured light or time-of-flight.
*   **Inertial Measurement Units (IMUs)**: Measure a robot's orientation, angular velocity, and linear acceleration. Typically include:
    *   **Accelerometers**: Measure linear acceleration.
    *   **Gyroscopes**: Measure angular velocity.
    *   **Magnetometers**: Measure magnetic fields to determine heading (compass).
*   **Force/Torque Sensors**: Measure forces and torques applied to a robot, important for manipulation and compliant interaction.
*   **Encoders**: Measure the angular or linear position of a motor shaft or joint, crucial for precise control of movement.
*   **Environmental Sensors**: Measure ambient conditions like temperature, humidity, and pressure.

## Actuators: The Robot's Muscles

Actuators are components that enable a robot to move and interact with the physical world. They convert electrical energy into mechanical motion.

### Types of Actuators:

*   **Electric Motors**: The most common type of actuator in robotics.
    *   **DC Motors**: Simple, inexpensive, and good for continuous rotation.
    *   **Stepper Motors**: Provide precise angular positioning without feedback, often used in applications requiring accurate indexing.
    *   **Servo Motors**: DC motors coupled with a gearbox and a position feedback control system, allowing for precise control of angular position.
    *   **Brushless DC (BLDC) Motors**: Offer higher efficiency, longer lifespan, and better power-to-weight ratio than brushed DC motors.
*   **Pneumatic Actuators**: Use compressed air to generate linear or rotary motion, common in industrial automation for high force applications.
*   **Hydraulic Actuators**: Use incompressible fluid under pressure to generate very high forces, typically found in heavy-duty robotics.
*   **Solenoids**: Electromechanical devices that convert electrical energy into linear motion, often used for simple on/off actions like locking mechanisms.

## Microcontrollers and Microprocessors: The Robot's Brain

These are the computational units that process sensor data, execute control algorithms, and manage the robot's overall behavior.

*   **Microcontrollers (MCUs)**: Integrated circuits designed to perform specific control functions. They combine a CPU, memory, and input/output peripherals on a single chip. Examples: Arduino, ESP32, STM32. Ideal for low-level control, real-time tasks, and embedded systems.
*   **Microprocessors (MPUs)**: More powerful general-purpose CPUs found in computers. They require external memory and peripherals. Examples: Raspberry Pi, NVIDIA Jetson, Intel NUC. Ideal for high-level computation, complex AI algorithms, vision processing, and running operating systems like Linux or ROS.

## Power Systems: The Robot's Lifeblood

Robots require a reliable power source to operate their electronic components, sensors, and actuators.

*   **Batteries**: Provide portable power for mobile robots. Common types include Lithium-Ion (Li-Ion), Lithium Polymer (LiPo), and Nickel-Metal Hydride (NiMH). Key considerations are capacity (Ah), voltage (V), and discharge rate (C-rating).
*   **Power Supplies**: Convert AC wall power to the DC voltages required by the robot's components.
*   **Power Distribution Boards (PDBs)**: Distribute power from the main source to various components, often including voltage regulators to provide different voltage levels.
*   **Voltage Regulators**: Ensure stable voltage supply to sensitive electronic components, converting higher voltages to lower, regulated ones (e.g., 12V to 5V or 3.3V).

Proper selection and integration of these hardware components are essential for building a functional, robust, and efficient robotic system. The next steps involve understanding how these components communicate and are programmed to achieve desired robotic behaviors.
