# TriCup Stacker submission checklist

- [ ] State the criteria for success, including autonomous localization, stable placement, avoiding collisions and cup damage, and nesting.
- [ ] Explain the trade-offs of tagged uniform cups, blue tape, wrist sensing and vertical travel. Connect them to robustness, durability and cycle time.
- [ ] Explain how a shift after release can affect the next layer when the planner relies on stored positions.
- [ ] Verify the RealSense and gripper models from the lab equipment or records. Leave models unspecified if unconfirmed.
- [ ] Add a parts list and annotate the setup photo to identify the UR7e, gripper, camera, tags, cups and tape.
- [ ] Link manufacturer datasheets for the arm, camera and gripper. Note that the team made no custom CAD models or URDFs.
- [ ] Use slides 7–8 to illustrate ROS 2 nodes, topics and the camera-to-base transform. Distinguish team code from MoveIt and ROS 2 functionality.
- [ ] Explain how the launch file connects these components. Check the new execution sequence against the final configuration.
- [ ] If time allows, illustrate path selection and lift clearance from slides 12–14.
- [ ] Report the confirmed hardware successes. The team built 3-, 6- and 10-cup pyramids and unstacked both 6- and 10-cup pyramids into a nested column. The embedded clip shows the six-cup case.
- [ ] Describe the live showcase separately. The robot crushed cups during the live attempt, so the team showed the recorded demo. Avoid assigning a cause without evidence.
- [ ] Compare those outcomes with the design criteria, especially cup protection and repeatability. Consolidate duplicate dry-run discussion in Implementation.
- [ ] Add trial counts or elapsed times only if recorded. Include ten-cup footage or a photo if available.
- [ ] Replace all “TO FILL IN” fields in Team with a short bio and specific contributions for each member.
- [ ] Review the robotics repo before making it public. Verify the Materials link and launch file while signed out.
- [ ] Verify the deployed website, Drive link and inline video on desktop and mobile while signed out. Confirm the video explains the goal as well as showing the robot in action.
- [ ] Search index.html for remaining placeholders and submit the production URL.
