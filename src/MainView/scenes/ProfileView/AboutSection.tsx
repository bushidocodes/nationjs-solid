import { List, type SolidTerm, Value } from "@solid/react";
import styled from "styled-components";
import { colors } from "../../../theme";

const SectionWrapper = styled.div`
  background-color: ${colors.white};
  margin-top: 12px;
  display: flex;
  flex-direction: column;
  border: solid 1px ${colors.borderGrayLight};
`;

const SectionBody = styled.div`
  padding: 10px;
`;

const SectionHeader = styled.div`
  background-color: ${colors.surfaceGray};
  padding-left: 12px;
  padding-right: 12px;
  border-bottom: solid 1px ${colors.borderGrayLight};
`;

const SubSectionHeader = styled.h4`
  padding-left: 12px;
  padding-right: 12px;
  margin: 0px;
`;

function httpHref(value: string): string | undefined {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return undefined;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    return undefined;
  }
  return url.href;
}

const renderLinkedLI = (elem: SolidTerm) => {
  const href = httpHref(elem.id);
  if (!href) {
    return <li key={elem.id}>{elem.id}</li>;
  }
  return (
    <a key={elem.id} href={href}>
      <li>{elem.id}</li>
    </a>
  );
};

interface AboutSectionProps {
  webid: string;
}

function AboutSection({ webid }: AboutSectionProps) {
  const sourceHref = httpHref(webid);
  return (
    <SectionWrapper>
      <SectionHeader>
        <h3>About</h3>
      </SectionHeader>
      <SectionBody>
        <SubSectionHeader>Biographic Data</SubSectionHeader>
        <ul>
          <li>
            First Name:
            <Value src={`[${webid}].firstName`} />
          </li>
          <li>
            Last Name:
            <Value src={`[${webid}].familyName`} />
          </li>
          <li>
            Nickname:
            <Value src={`[${webid}].nick`} />
          </li>
          <li>
            Birthday:
            <Value src={`[${webid}].birthday`} />
          </li>
          <li>
            Age:
            <Value src={`[${webid}].age`} />
          </li>
          <li>
            Gender:
            <Value src={`[${webid}].gender`} />
          </li>
        </ul>
        <SubSectionHeader>Pages</SubSectionHeader>
        <ul>
          <List src={`[${webid}].weblog`} container={(items) => items}>
            {renderLinkedLI}
          </List>
          <List src={`[${webid}].homepage`} container={(items) => items}>
            {renderLinkedLI}
          </List>
          <List src={`[${webid}].page`} container={(items) => items}>
            {renderLinkedLI}
          </List>
          <List src={`[${webid}].publications`} container={(items) => items}>
            {renderLinkedLI}
          </List>
          <List src={`[${webid}].account`} container={(items) => items}>
            {renderLinkedLI}
          </List>
        </ul>
        <SubSectionHeader>Source Data</SubSectionHeader>
        <ul>
          {sourceHref ? (
            <a href={sourceHref}>
              <li>{webid}</li>
            </a>
          ) : (
            <li>{webid}</li>
          )}
        </ul>
      </SectionBody>
    </SectionWrapper>
  );
}

export default AboutSection;
