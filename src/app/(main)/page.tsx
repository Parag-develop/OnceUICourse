"use client";

import ColorBends from "@/components/ColorBlends";
import {
  Heading,
  Text,
  Column,
  Badge,
  RevealFx,
  Mask,
} from "@once-ui-system/core";

export default function Home() {
  return (
    <>

      {/* Background Layer */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
      }}>


        <ColorBends
          colors={["#ff5c7a"]}
          rotation={0}
          speed={0.2}
          scale={1.5}
          frequency={1}
          warpStrength={1}
          mouseInfluence={2}
          parallax={0.5}
          noise={0.1}
          transparent
          autoRotate={0.2}
        />
      </div>

      {/* Content Layer */}
      <Column
        fillWidth
        center
        padding="l"
        style={{
          minHeight: "100vh",
          position: 'relative',
          zIndex: 1
        }}
      >
        <Column maxWidth="s" horizontal="center" gap="l" align="center">
          <Heading variant="display-strong-xl" marginTop="24">
            <RevealFx translateY={0.5}>
              Sculpting Dreams One Strand at a Time
            </RevealFx>
          </Heading>

          <Text
            variant="heading-default-xl"
            // onBackground="neutral-weak"
            wrap="balance"
            marginBottom="16"
          >
            <RevealFx delay={0.2} translateY={1}>
              The Art of Refined Hair
            </RevealFx>
          </Text>

          <Column align="center" horizontal="center">
            <RevealFx delay={0.4} translateY={1}>
              <Badge
                href="/dashboard"
                id="badge-4"
                title="Courses"
                icon="pages"
                textVariant="label-default-s"
              />
            </RevealFx>
          </Column>
        </Column>
      </Column>

    </>
  );
}