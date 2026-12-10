import fs from "fs"
import path from "path"
import { updateIssueTemplates } from "./IssueTemplate"
import type { OrgData } from "./types"
import { imageFrontmatterValue, isLocalImageToCopy, quote } from "./utils"

export class OrgWriter {
  createOrgFile(orgData: OrgData): void {
    const orgDir = path.join(process.cwd(), "src", "content", "orgs", orgData.org)
    const orgFile = path.join(orgDir, "index.md")

    try {
      // Create directory if it doesn't exist
      fs.mkdirSync(orgDir, { recursive: true })

      // Generate markdown content
      const fileContent = this.generateOrgFile(orgData)

      // Write the file
      fs.writeFileSync(orgFile, fileContent, "utf8")

      // if got hero image, copy it to the orgs directory
      if (isLocalImageToCopy(orgData.heroImage)) {
        const heroImageFilename = path.basename(orgData.heroImage)
        const heroImageDest = path.join(orgDir, heroImageFilename)
        fs.copyFileSync(orgData.heroImage, heroImageDest)
        console.log(`Hero image copied to: ${heroImageDest}`)
      }

      // if got logo image, copy it to the orgs directory
      if (isLocalImageToCopy(orgData.logoImage)) {
        const logoImageFilename = path.basename(orgData.logoImage)
        const logoImageDest = path.join(orgDir, logoImageFilename)
        fs.copyFileSync(orgData.logoImage, logoImageDest)
        console.log(`Logo image copied to: ${logoImageDest}`)
      }

      // list the new org in the event submission issue forms' dropdowns
      for (const template of updateIssueTemplates()) console.log(`Added the org to ${template}`)

      console.log("\n✅ Org created successfully!")
      console.log(`📁 Location: ${orgFile}`)
      console.log("\n🎉 Your org is ready to be committed to the repository!")
    } catch (error) {
      console.error("Error creating org file:", error)
      throw error
    }
  }

  private generateOrgFile(orgData: OrgData): string {
    let content = ""

    // start of front matter
    content += "---\n"
    content += `title: ${quote(orgData.title)}\n`

    // description is used for SEO and card preview, truncate to 160 characters
    if (orgData.description) {
      // replace newlines with spaces
      const seoDescription = orgData.description.replace(/\n/g, " ").substring(0, 160)
      content += `description: ${quote(seoDescription)}\n`
    } else {
      content += `description: ""\n`
    }

    // if hero image is a file path, use only the filename
    content += `heroImage: ${quote(imageFrontmatterValue(orgData.heroImage))}\n`

    // if logo image is a file path, use only the filename
    content += `logoImage: ${quote(imageFrontmatterValue(orgData.logoImage))}\n`

    // event tags
    content += "# Add up to 10 tags for your organisation\n"
    if (orgData.tags && orgData.tags.length > 0) {
      content += `tags: [${orgData.tags.map(quote).join(", ")}]\n`
    } else {
      content += `tags: []\n`
    }

    // links
    content += "# (Optional) Links ----------------------------------\n"
    content += orgData.website ? `website: ${orgData.website}\n` : "# website: <url>\n"
    content += orgData.twitter ? `twitter: ${orgData.twitter}\n` : "# twitter: <url>\n"
    content += orgData.facebook ? `facebook: ${orgData.facebook}\n` : "# facebook: <url>\n"
    content += orgData.instagram ? `instagram: ${orgData.instagram}\n` : "# instagram: <handle_without_@>\n"
    content += orgData.linkedin ? `linkedin: ${orgData.linkedin}\n` : "# linkedin: <url>\n"
    content += orgData.youtube ? `youtube: ${orgData.youtube}\n` : "# youtube: <url>\n"
    content += orgData.tiktok ? `tiktok: ${orgData.tiktok}\n` : "# tiktok: <url>\n"
    content += orgData.discord ? `discord: ${orgData.discord}\n` : "# discord: <url>\n"
    content += orgData.github ? `github: ${orgData.github}\n` : "# github: <url>\n"
    content += orgData.telegram ? `telegram: ${orgData.telegram}\n` : "# telegram: <url>\n"
    content += orgData.meetup ? `meetup: ${orgData.meetup}\n` : "# meetup: <url>\n"
    content += orgData.luma ? `luma: ${orgData.luma}\n` : "# luma: <calendar url>\n"

    // end of front matter
    content += "---\n\n"

    // add event content
    content += orgData.content ? orgData.content : ""

    return content
  }
}
