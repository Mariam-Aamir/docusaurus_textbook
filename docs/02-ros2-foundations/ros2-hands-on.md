---
sidebar_position: 2
---

# ROS 2 Hands-On

In this hands-on tutorial, we will create a simple ROS 2 package with a publisher and a subscriber node. The publisher node will publish a "Hello, World!" message, and the subscriber node will receive and print the message.

## Creating a ROS 2 Package

First, let's create a new ROS 2 package. Open a terminal and source your ROS 2 installation. Then, create a new directory for your workspace and a `src` directory inside it:

```bash
mkdir -p ros2_ws/src
cd ros2_ws
```

Now, create a new package named `my_first_package`:

```bash
ros2 pkg create --build-type ament_python my_first_package
```

This will create a new directory named `my_first_package` with the basic structure of a Python-based ROS 2 package.

## Writing the Publisher Node

Now, let's write the publisher node. Create a new file named `publisher_node.py` inside the `my_first_package/my_first_package` directory:

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class HelloWorldPublisher(Node):
    def __init__(self):
        super().__init__('hello_world_publisher')
        self.publisher_ = self.create_publisher(String, 'hello_world', 10)
        self.timer = self.create_timer(0.5, self.timer_callback)

    def timer_callback(self):
        msg = String()
        msg.data = 'Hello, World!'
        self.publisher_.publish(msg)
        self.get_logger().info('Publishing: "%s"' % msg.data)

def main(args=None):
    rclpy.init(args=args)
    hello_world_publisher = HelloWorldPublisher()
    rclpy.spin(hello_world_publisher)
    hello_world_publisher.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

This code defines a `HelloWorldPublisher` class that inherits from `rclpy.node.Node`. The publisher publishes a `std_msgs.msg.String` message to the `hello_world` topic every 0.5 seconds.

## Writing the Subscriber Node

Next, let's write the subscriber node. Create a new file named `subscriber_node.py` in the same directory:

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class HelloWorldSubscriber(Node):
    def __init__(self):
        super().__init__('hello_world_subscriber')
        self.subscription = self.create_subscription(
            String,
            'hello_world',
            self.listener_callback,
            10)
        self.subscription  # prevent unused variable warning

    def listener_callback(self, msg):
        self.get_logger().info('I heard: "%s"' % msg.data)

def main(args=None):
    rclpy.init(args=args)
    hello_world_subscriber = HelloWorldSubscriber()
    rclpy.spin(hello_world_subscriber)
    hello_world_subscriber.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

This code defines a `HelloWorldSubscriber` class that subscribes to the `hello_world` topic and prints the received message to the console.

## Building and Running the Nodes

To run these nodes, you first need to add them as entry points in your `setup.py` file. Open `my_first_package/setup.py` and add the following lines to the `entry_points` in the `console_scripts` section:

```python
'publisher = my_first_package.publisher_node:main',
'subscriber = my_first_package.subscriber_node:main',
```

Now, build your package:

```bash
cd ~/ros2_ws
colcon build
```

And source the setup file:

```bash
source install/setup.bash
```

Now you can run the publisher and subscriber nodes in separate terminals:

**Terminal 1:**
```bash
ros2 run my_first_package publisher
```

**Terminal 2:**
```bash
ros2 run my_first_package subscriber
```

You should see the publisher printing the "Publishing: 'Hello, World!'" message and the subscriber printing the "I heard: 'Hello, World!'" message.

Congratulations! You have successfully created your first ROS 2 publisher and subscriber. This simple example demonstrates the fundamental concepts of ROS 2 communication.