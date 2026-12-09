"use client";
import { useState } from "react";

import { CONTACT_INFO } from "@/constants";
import { API_HOST } from "@/environment";
import { teko } from "@/fonts";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import Input from "@/components/ui/Input";
import PageHeader from "@/components/ui/PageHeader";

export default function Contact() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleEmailChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setEmail(e.target.value);
  };

  const handleSubscribeToMailingList = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // TODO: get the api host from environment variables
      const res = await fetch(`${API_HOST}/api/v1/emails`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus({
          type: "success",
          message:
            "Now for one last step... Please check your inbox for a verifcation email and click the link to finish signing up.",
        });
        setEmail("");
      } else {
        setStatus({
          type: "error",
          message: "Something didn't work quite as expected. Please try again.",
        });
      }
    } catch (err) {
      console.error(err);
      setStatus({
        type: "error",
        message:
          "Uh oh, there was a problem subscribing that email. Please try again.",
      });
    }
  };

  return (
    <Container className="flex flex-col pb-10">
      <PageHeader title="Contact" />
      <Card className="mb-4">
        <ul className="mx-auto w-full max-w-2xl">
          {CONTACT_INFO.map(({ label, value, href }) => {
            return (
              <li
                key={`contact-${label}`}
                className="flex flex-col md:flex-row flex-wrap h-15 md:h-10 justify-between"
              >
                <p className="text-yellow text-xl lg:text-2xl">{label}:</p>
                <a
                  className="hover:underline hover:text-yellow text-lg lg:text-xl"
                  href={href}
                >
                  {value}
                </a>
              </li>
            );
          })}
        </ul>
      </Card>
      <Card>
        <form
          id="mailing-list"
          onSubmit={handleSubscribeToMailingList}
          className="mx-auto flex w-full max-w-2xl flex-col items-start space-y-4"
        >
          <h2
            className={`${teko.className} text-yellow text-5xl lg:text-7xl self-center w-full text-center lg:text-start`}
          >
            Join Our Mailing List
          </h2>
          <p className="text-lg lg:text-2xl text-center lg:text-start mb-6">
            Enter your email to get the latest updates on Solar Garlic shows and
            releases!
          </p>
          <Input
            type="email"
            name="email"
            placeholder="jammer@funkytimes.com"
            value={email}
            onChange={handleEmailChange}
            required
          />
          <Button type="submit" className="w-full text-xl">
            Sign Up
          </Button>
          {
            // TODO: add styling depending on status type
            status?.message &&
              (status.type === "success" ? (
                <>
                  <p className="text-4xl text-yellow">Success!</p>
                  <p className="text-2xl text-white">{status.message}</p>
                </>
              ) : status.type === "error" ? (
                <>
                  <p className="text-4xl text-red-500">Oh No!</p>
                  <p className="text-2xl text-white-500">{status.message}</p>
                </>
              ) : (
                <></>
              ))
          }
        </form>
      </Card>
    </Container>
  );
}
