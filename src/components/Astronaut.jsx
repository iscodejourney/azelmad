import React, { useRef,useEffect } from 'react'
import { useGLTF, useAnimations } from '@react-three/drei'

export default function Astronaut(props) {
  const group = useRef()
  const { nodes, materials, animations } = useGLTF('/mercenary_astronaut.glb')
  const { actions } = useAnimations(animations, group)

  useEffect(() => {
    if (!actions) return
    Object.values(actions).forEach(a => a.stop())

    const keys = Object.keys(actions)
    const selected = keys[props.animation - 1]
    if (selected) {
      actions[selected].reset().fadeIn(0.5).play()
    }
  }, [props.animation, actions])


  return (
    <group ref={group} {...props} dispose={null}  >
      <group name="Sketchfab_Scene">
        <group name="Sketchfab_model" rotation={[-Math.PI / 2, 0, 0]} scale={13.412}>
          <group name="fbx_mergefbx" rotation={[Math.PI / 2, 0, 0]} scale={0.001}>
            <group name="Object_2">
              <group name="RootNode">
                <group name="Object_4">
                  <primitive object={nodes._rootJoint} />
                  <skinnedMesh
                    name="Object_7"
                    geometry={nodes.Object_7.geometry}
                    material={materials.mat_helmet_cap}
                    skeleton={nodes.Object_7.skeleton}
                  />
                  <skinnedMesh
                    name="Object_9"
                    geometry={nodes.Object_9.geometry}
                    material={materials.mat_body}
                    skeleton={nodes.Object_9.skeleton}
                  />
                  <skinnedMesh
                    name="Object_10"
                    geometry={nodes.Object_10.geometry}
                    material={materials.mat_body}
                    skeleton={nodes.Object_10.skeleton}
                  />
                  <skinnedMesh
                    name="Object_12"
                    geometry={nodes.Object_12.geometry}
                    material={materials.mat_body1}
                    skeleton={nodes.Object_12.skeleton}
                  />
                  <skinnedMesh
                    name="Object_14"
                    geometry={nodes.Object_14.geometry}
                    material={materials.mat_head}
                    skeleton={nodes.Object_14.skeleton}
                  />
                  <skinnedMesh
                    name="Object_16"
                    geometry={nodes.Object_16.geometry}
                    material={materials.mat_eye_transp}
                    skeleton={nodes.Object_16.skeleton}
                  />
                  <skinnedMesh
                    name="Object_18"
                    geometry={nodes.Object_18.geometry}
                    material={materials.material}
                    skeleton={nodes.Object_18.skeleton}
                  />
                  <skinnedMesh
                    name="Object_20"
                    geometry={nodes.Object_20.geometry}
                    material={materials.mat_eye_transp}
                    skeleton={nodes.Object_20.skeleton}
                  />
                  <skinnedMesh
                    name="Object_22"
                    geometry={nodes.Object_22.geometry}
                    material={materials.material}
                    skeleton={nodes.Object_22.skeleton}
                  />
                  <skinnedMesh
                    name="Object_24"
                    geometry={nodes.Object_24.geometry}
                    material={materials.mat_teeth}
                    skeleton={nodes.Object_24.skeleton}
                  />
                  <skinnedMesh
                    name="Object_26"
                    geometry={nodes.Object_26.geometry}
                    material={materials.mat_teeth}
                    skeleton={nodes.Object_26.skeleton}
                  />
                  <skinnedMesh
                    name="Object_28"
                    geometry={nodes.Object_28.geometry}
                    material={materials.mat_helmet_glass}
                    skeleton={nodes.Object_28.skeleton}
                  />
                  <skinnedMesh
                    name="Object_30"
                    geometry={nodes.Object_30.geometry}
                    material={materials.mat_helmet_glass_cover}
                    skeleton={nodes.Object_30.skeleton}
                  />
                  <skinnedMesh
                    name="Object_32"
                    geometry={nodes.Object_32.geometry}
                    material={materials.mat_helmet_glass}
                    skeleton={nodes.Object_32.skeleton}
                  />
                  <skinnedMesh
                    name="Object_34"
                    geometry={nodes.Object_34.geometry}
                    material={materials.mat_helmet}
                    skeleton={nodes.Object_34.skeleton}
                  />
                  <skinnedMesh
                    name="Object_36"
                    geometry={nodes.Object_36.geometry}
                    material={materials.mat_knee_pod}
                    skeleton={nodes.Object_36.skeleton}
                  />
                  <skinnedMesh
                    name="Object_38"
                    geometry={nodes.Object_38.geometry}
                    material={materials.mat_knee_pod}
                    skeleton={nodes.Object_38.skeleton}
                  />
                  <skinnedMesh
                    name="Object_40"
                    geometry={nodes.Object_40.geometry}
                    material={materials.mat_hair2_hi}
                    skeleton={nodes.Object_40.skeleton}
                  />
                  <skinnedMesh
                    name="Object_42"
                    geometry={nodes.Object_42.geometry}
                    material={materials.mat_hair2_hi}
                    skeleton={nodes.Object_42.skeleton}
                  />
                  <skinnedMesh
                    name="Object_44"
                    geometry={nodes.Object_44.geometry}
                    material={materials.mat_frame}
                    skeleton={nodes.Object_44.skeleton}
                  />
                  <skinnedMesh
                    name="Object_46"
                    geometry={nodes.Object_46.geometry}
                    material={materials.mat_tablet}
                    skeleton={nodes.Object_46.skeleton}
                  />
                  <skinnedMesh
                    name="Object_48"
                    geometry={nodes.Object_48.geometry}
                    material={materials.mat_frame}
                    skeleton={nodes.Object_48.skeleton}
                  />
                  <skinnedMesh
                    name="Object_50"
                    geometry={nodes.Object_50.geometry}
                    material={materials.mat_helmet_glass}
                    skeleton={nodes.Object_50.skeleton}
                  />
                  <skinnedMesh
                    name="Object_52"
                    geometry={nodes.Object_52.geometry}
                    material={materials.mat_frame}
                    skeleton={nodes.Object_52.skeleton}
                  />
                  <skinnedMesh
                    name="Object_54"
                    geometry={nodes.Object_54.geometry}
                    material={materials.mat_frame}
                    skeleton={nodes.Object_54.skeleton}
                  />
                  <skinnedMesh
                    name="Object_56"
                    geometry={nodes.Object_56.geometry}
                    material={materials.mat_tablet}
                    skeleton={nodes.Object_56.skeleton}
                  />
                  <skinnedMesh
                    name="Object_58"
                    geometry={nodes.Object_58.geometry}
                    material={materials.mat_tablet_screen}
                    skeleton={nodes.Object_58.skeleton}
                  />
                  <skinnedMesh
                    name="Object_60"
                    geometry={nodes.Object_60.geometry}
                    material={materials.mat_pauldrons}
                    skeleton={nodes.Object_60.skeleton}
                  />
                  <skinnedMesh
                    name="Object_62"
                    geometry={nodes.Object_62.geometry}
                    material={materials.mat_pauldrons}
                    skeleton={nodes.Object_62.skeleton}
                  />
                  <skinnedMesh
                    name="Object_64"
                    geometry={nodes.Object_64.geometry}
                    material={materials.mat_pauldrons}
                    skeleton={nodes.Object_64.skeleton}
                  />
                  <skinnedMesh
                    name="Object_66"
                    geometry={nodes.Object_66.geometry}
                    material={materials.mat_crate_02}
                    skeleton={nodes.Object_66.skeleton}
                  />
                  <skinnedMesh
                    name="Object_68"
                    geometry={nodes.Object_68.geometry}
                    material={materials.mat_crate_03}
                    skeleton={nodes.Object_68.skeleton}
                  />
                  <skinnedMesh
                    name="Object_70"
                    geometry={nodes.Object_70.geometry}
                    material={materials.mat_crate_01}
                    skeleton={nodes.Object_70.skeleton}
                  />
                  <skinnedMesh
                    name="Object_72"
                    geometry={nodes.Object_72.geometry}
                    material={materials.mat_crate_08}
                    skeleton={nodes.Object_72.skeleton}
                  />
                  <skinnedMesh
                    name="Object_74"
                    geometry={nodes.Object_74.geometry}
                    material={materials.mat_crate_05}
                    skeleton={nodes.Object_74.skeleton}
                  />
                  <skinnedMesh
                    name="Object_76"
                    geometry={nodes.Object_76.geometry}
                    material={materials.mat_crate_05}
                    skeleton={nodes.Object_76.skeleton}
                  />
                  <skinnedMesh
                    name="Object_78"
                    geometry={nodes.Object_78.geometry}
                    material={materials.mat_crate_05}
                    skeleton={nodes.Object_78.skeleton}
                  />
                  <skinnedMesh
                    name="Object_80"
                    geometry={nodes.Object_80.geometry}
                    material={materials.mat_frame}
                    skeleton={nodes.Object_80.skeleton}
                  />
                  <skinnedMesh
                    name="Object_82"
                    geometry={nodes.Object_82.geometry}
                    material={materials.mat_frame}
                    skeleton={nodes.Object_82.skeleton}
                  />
                  <skinnedMesh
                    name="Object_84"
                    geometry={nodes.Object_84.geometry}
                    material={materials.mat_frame}
                    skeleton={nodes.Object_84.skeleton}
                  />
                  <skinnedMesh
                    name="Object_86"
                    geometry={nodes.Object_86.geometry}
                    material={materials.mat_frame}
                    skeleton={nodes.Object_86.skeleton}
                  />
                  <skinnedMesh
                    name="Object_88"
                    geometry={nodes.Object_88.geometry}
                    material={materials.mat_frame}
                    skeleton={nodes.Object_88.skeleton}
                  />
                  <skinnedMesh
                    name="Object_90"
                    geometry={nodes.Object_90.geometry}
                    material={materials.mat_frame}
                    skeleton={nodes.Object_90.skeleton}
                  />
                  <skinnedMesh
                    name="Object_92"
                    geometry={nodes.Object_92.geometry}
                    material={materials.mat_frame}
                    skeleton={nodes.Object_92.skeleton}
                  />
                  <skinnedMesh
                    name="Object_94"
                    geometry={nodes.Object_94.geometry}
                    material={materials.mat_frame}
                    skeleton={nodes.Object_94.skeleton}
                  />
                  <skinnedMesh
                    name="Object_96"
                    geometry={nodes.Object_96.geometry}
                    material={materials.mat_frame}
                    skeleton={nodes.Object_96.skeleton}
                  />
                  <skinnedMesh
                    name="Object_98"
                    geometry={nodes.Object_98.geometry}
                    material={materials.mat_frame}
                    skeleton={nodes.Object_98.skeleton}
                  />
                  <skinnedMesh
                    name="Object_100"
                    geometry={nodes.Object_100.geometry}
                    material={materials.mat_backpack}
                    skeleton={nodes.Object_100.skeleton}
                  />
                  <skinnedMesh
                    name="Object_102"
                    geometry={nodes.Object_102.geometry}
                    material={materials.mat_frame}
                    skeleton={nodes.Object_102.skeleton}
                  />
                  <skinnedMesh
                    name="Object_104"
                    geometry={nodes.Object_104.geometry}
                    material={materials.mat_backpack}
                    skeleton={nodes.Object_104.skeleton}
                  />
                  <skinnedMesh
                    name="Object_106"
                    geometry={nodes.Object_106.geometry}
                    material={materials.mat_backpack}
                    skeleton={nodes.Object_106.skeleton}
                  />
                  <group name="Object_6" position={[0, 6.831, 0]} rotation={[-Math.PI / 2, 0, 0]} />
                  <group name="Object_8" position={[0, 8.372, 0]} rotation={[-Math.PI / 2, 0, 0]} />
                  <group
                    name="Object_11"
                    position={[0, 8.372, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_13"
                    position={[0, 8.372, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_15"
                    position={[-2.767, 167.77, 0.621]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_17"
                    position={[2.766, 167.77, 0.621]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_19"
                    position={[2.766, 167.77, 0.621]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_21"
                    position={[-2.767, 167.77, 0.621]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_23"
                    position={[-0.002, 150.149, -5.003]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_25"
                    position={[-0.002, 150.149, -5.003]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_27"
                    position={[0, 8.372, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_29"
                    position={[0, 8.372, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_31"
                    position={[0, 8.372, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_33"
                    position={[0, 8.372, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_35"
                    position={[-18.426, 43.202, 11.229]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_37"
                    position={[17.991, 43.202, 11.229]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_39"
                    position={[6.761, 166.786, -2.674]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_41"
                    position={[-1.61, 173.21, 1.749]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_43"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_45"
                    position={[0, 8.372, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_47"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_49"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_51"
                    position={[-0.002, 8.378, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_53"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_55"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_57"
                    position={[0, 8.372, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_59"
                    position={[0, 8.372, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_61"
                    position={[0, 8.372, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_63"
                    position={[0, 8.372, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_65"
                    position={[0.008, 91.151, -47.062]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_67"
                    position={[0.008, 91.151, -47.062]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_69"
                    position={[0.008, 91.151, -47.062]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_71"
                    position={[0.008, 91.151, -47.062]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_73"
                    position={[0.008, 91.151, -47.062]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_75"
                    position={[0.008, 91.151, -47.062]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_77"
                    position={[0.008, 91.151, -47.062]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_79"
                    position={[0.008, 91.151, -47.062]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_81"
                    position={[0.008, 91.151, -47.062]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_83"
                    position={[0.008, 91.151, -47.062]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_85"
                    position={[0.008, 91.151, -47.062]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_87"
                    position={[0.008, 91.151, -47.062]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_89"
                    position={[0.008, 91.151, -47.062]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_91"
                    position={[0.008, 91.151, -47.062]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_93"
                    position={[0.008, 91.151, -47.062]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_95"
                    position={[0.008, 91.151, -47.062]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_97"
                    position={[0.008, 91.151, -47.062]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_99"
                    position={[0.008, 91.151, -47.062]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_101"
                    position={[0.008, 91.151, -47.062]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_103"
                    position={[0.008, 91.151, -47.062]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="Object_105"
                    position={[0.008, 91.151, -47.062]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="head_helmet_cap"
                    position={[0, 6.831, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group name="body_top" position={[0, 8.372, 0]} rotation={[-Math.PI / 2, 0, 0]} />
                  <group
                    name="body_bottom"
                    position={[0, 8.372, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group name="head" position={[0, 8.372, 0]} rotation={[-Math.PI / 2, 0, 0]} />
                  <group
                    name="head_eye2"
                    position={[-2.767, 167.77, 0.621]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="head_eye1_sclera"
                    position={[2.766, 167.77, 0.621]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="head_eye1"
                    position={[2.766, 167.77, 0.621]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="head_eye2_sclera"
                    position={[-2.767, 167.77, 0.621]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="head_gums"
                    position={[-0.002, 150.149, -5.003]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="head_teeth"
                    position={[-0.002, 150.149, -5.003]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="helmet_base_camera_glass"
                    position={[0, 8.372, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="helmet_base_glass_cover"
                    position={[0, 8.372, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="helmet_base_glass"
                    position={[0, 8.372, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="helmet_base"
                    position={[0, 8.372, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_knee_pod2"
                    position={[-18.426, 43.202, 11.229]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_knee_pod1"
                    position={[17.991, 43.202, 11.229]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="head_hair_beard"
                    position={[6.761, 166.786, -2.674]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="head_hair"
                    position={[-1.61, 173.21, 1.749]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_frame_base"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="body_top_tablet_base"
                    position={[0, 8.372, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_frame_fonar"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_frame_fonar_glass"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_frame_fonar_plug"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_frame_radio"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_body_top_tablet"
                    position={[0, 8.372, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_body_top_tablet_screen"
                    position={[0, 8.372, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_pauldrons_top"
                    position={[0, 8.372, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_pauldrons"
                    position={[0, 8.372, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_pauldrons_container"
                    position={[0, 8.372, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_crate_02"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_crate_03"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_crate_01"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_crate_08"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_crate_05_1"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_crate_05_2"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_crate_05_3"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_crate_lock_9"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_crate_lock_1"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_crate_lock_2"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_crate_lock_3"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_crate_lock_4"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_crate_lock_5"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_crate_lock_6"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_crate_lock_7"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_crate_lock_8"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_frame_top"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_cloth_pack"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_cloth_pack_pins"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_backpack_top"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                  <group
                    name="_stuff_backpack_cargo"
                    position={[0.001, 8.371, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                  />
                </group>
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  )
}

useGLTF.preload('/mercenary_astronaut.glb')